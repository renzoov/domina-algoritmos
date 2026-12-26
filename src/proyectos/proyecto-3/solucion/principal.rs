// Buscador con autocompletado y corrector: solución.
use std::cmp::Reverse;
use std::collections::{BTreeMap, HashMap};
use std::io::BufRead;
use std::time::Instant;

// @parte normaliza
// El paquete unicode-normalization quita las tildes de cualquier idioma. Esta tabla no necesita descargar nada
fn sin_tilde(c: char) -> char {
    match c {
        'á' | 'à' | 'â' | 'ä' | 'ã' => 'a',
        'é' | 'è' | 'ê' | 'ë' => 'e',
        'í' | 'ì' | 'î' | 'ï' => 'i',
        'ó' | 'ò' | 'ô' | 'ö' | 'õ' => 'o',
        'ú' | 'ù' | 'û' | 'ü' => 'u',
        'ñ' => 'n',
        'ç' => 'c',
        _ => c,
    }
}

fn palabras(texto: &str) -> Vec<String> {
    let limpio: String = texto.to_lowercase().chars().map(sin_tilde).collect();
    limpio.split(|c: char| !c.is_ascii_alphanumeric()).filter(|p| !p.is_empty()).map(String::from).collect()
}
// @fin

// @parte indice
#[derive(Default)]
struct Indice {
    donde: HashMap<String, HashMap<usize, usize>>, // palabra -> documento -> veces
    documentos: usize,
}

impl Indice {
    fn agrega(&mut self, numero: usize, texto: &str) {
        self.documentos += 1;
        for p in palabras(texto) {
            *self.donde.entry(p).or_default().entry(numero).or_default() += 1;
        }
    }

    fn con_todas(&self, consulta: &str) -> Vec<usize> {
        let listas: Option<Vec<_>> = palabras(consulta).iter().map(|p| self.donde.get(p)).collect();
        let Some(mut listas) = listas else { return vec![] }; // alguna palabra no sale en ningún documento
        listas.sort_by_key(|x| x.len()); // empieza por la palabra más rara
        let Some(corta) = listas.first() else { return vec![] };
        let mut sale: Vec<usize> = corta.keys().copied().filter(|d| listas.iter().all(|otra| otra.contains_key(d))).collect();
        sale.sort();
        sale
    }
}
// @fin

// @parte busca
fn busca(indice: &Indice, consulta: &str) -> Vec<(usize, i64)> {
    let puntos = |d: usize| {
        let mut total = 0.0;
        for p in palabras(consulta) {
            let donde = &indice.donde[&p];
            let veces = donde[&d] as f64;
            let rareza = (1.0 + indice.documentos as f64 / donde.len() as f64).ln();
            total += veces / (veces + 1.0) * rareza; // repetir ayuda, pero cada vez menos
        }
        (d, (total * 1000.0 + 0.5).floor() as i64)
    };
    let mut sale: Vec<_> = indice.con_todas(consulta).into_iter().map(puntos).collect();
    sale.sort_by_key(|&(d, puntos)| (Reverse(puntos), d));
    sale
}
// @fin

// @parte trie
#[derive(Default)]
struct Nodo {
    hijos: BTreeMap<char, Nodo>, // en orden alfabético
    veces: usize,                // cuántas veces acaba aquí una palabra
}

#[derive(Default)]
struct Trie {
    raiz: Nodo,
}

fn recorre(n: &Nodo, palabra: String, halladas: &mut Vec<(usize, String)>) {
    for (c, hijo) in &n.hijos {
        recorre(hijo, format!("{palabra}{c}"), halladas);
    }
    if n.veces > 0 {
        halladas.push((n.veces, palabra));
    }
}

impl Trie {
    fn agrega(&mut self, palabra: &str) {
        let mut n = &mut self.raiz;
        for c in palabra.chars() {
            n = n.hijos.entry(c).or_default();
        }
        n.veces += 1;
    }

    fn completa(&self, prefijo: &str, cuantas: usize) -> Vec<String> {
        let Some(n) = prefijo.chars().try_fold(&self.raiz, |n, c| n.hijos.get(&c)) else { return vec![] };
        let mut halladas = vec![];
        recorre(n, prefijo.to_string(), &mut halladas);
        halladas.sort_by(|a, b| b.0.cmp(&a.0).then(a.1.cmp(&b.1)));
        halladas.into_iter().take(cuantas).map(|x| x.1).collect()
    }
}
// @fin

// @parte distancia
// La fila de la tabla al añadir la letra c a la otra palabra
fn siguiente_fila(fila: &[usize], a: &[char], c: char) -> Vec<usize> {
    let mut nueva = vec![fila[0] + 1];
    for (j, &letra) in a.iter().enumerate() {
        nueva.push((nueva[j] + 1).min(fila[j + 1] + 1).min(fila[j] + (letra != c) as usize));
    }
    nueva
}

fn distancia(a: &str, b: &str) -> usize {
    let a: Vec<char> = a.chars().collect();
    b.chars().fold((0..=a.len()).collect::<Vec<_>>(), |fila, c| siguiente_fila(&fila, &a, c))[a.len()]
}

// mejor: a qué distancia, cuántas veces se usa y cuál es
fn baja(n: &Nodo, escrita: String, fila: Vec<usize>, a: &[char], tope: usize, mejor: &mut (usize, Reverse<usize>, String)) {
    if *fila.iter().min().unwrap() <= tope { // si no, ya se ha pasado: esta rama no sirve
        for (&c, hijo) in &n.hijos {
            baja(hijo, format!("{escrita}{c}"), siguiente_fila(&fila, a, c), a, tope, mejor);
        }
    }
    let suya = (fila[a.len()], Reverse(n.veces), escrita); // más cerca, más usada, antes en el alfabeto
    if n.veces > 0 && suya < *mejor {
        *mejor = suya;
    }
}

fn corrige(trie: &Trie, palabra: &str, tope: usize) -> String {
    let a: Vec<char> = palabra.chars().collect();
    let mut mejor = (tope + 1, Reverse(usize::MAX), "nada".to_string());
    baja(&trie.raiz, String::new(), (0..=a.len()).collect(), &a, tope, &mut mejor);
    mejor.2
}
// @fin

// @parte bloom
struct Bloom {
    bits: Vec<bool>,
    cuantos: usize,
}

impl Default for Bloom {
    fn default() -> Self {
        Bloom { bits: vec![false; 1024], cuantos: 3 }
    }
}

impl Bloom {
    fn sitios(&self, palabra: &str) -> Vec<usize> {
        let (mut a, mut b) = (7, 11);
        for c in palabra.chars() {
            a = (a * 31 + c as usize) % 1000003;
            b = (b * 131 + c as usize) % 999983;
        }
        (0..self.cuantos).map(|i| (a + i * b) % self.bits.len()).collect()
    }

    fn agrega(&mut self, palabra: &str) {
        for s in self.sitios(palabra) {
            self.bits[s] = true;
        }
    }
    fn quiza(&self, palabra: &str) -> bool {
        self.sitios(palabra).into_iter().all(|s| self.bits[s])
    }
}
// @fin

// @parte mide
fn mide(n: usize) -> String {
    let silabas: Vec<&str> = "ca sa pe rro ga to lu na ma re mon te rio so la".split(' ').collect();
    let mut s = 2026;
    let mut silaba = || {
        s = s * 48271 % 2147483647;
        silabas[s % silabas.len()]
    };
    let mut palabra = || [silaba(), silaba(), silaba()].concat();
    let textos: Vec<String> = (0..n).map(|_| (0..20).map(|_| palabra()).collect::<Vec<_>>().join(" ")).collect();
    let (mut indice, consulta) = (Indice::default(), "casape rrogato");
    let t = Instant::now();
    for (i, x) in textos.iter().enumerate() {
        indice.agrega(i, x);
    }
    let prepara = t.elapsed().as_millis();
    let t = Instant::now();
    let mut con = vec![];
    for _ in 0..100 {
        con = indice.con_todas(consulta);
    }
    let con_indice = t.elapsed().as_micros() / 100;
    let t = Instant::now();
    let sin: Vec<usize> = (0..n).filter(|&i| consulta.split(' ').all(|p| textos[i].split(' ').any(|x| x == p))).collect();
    let sin_indice = t.elapsed().as_micros();
    let igual = if con == sin { "igual" } else { "DISTINTO" };
    format!("{} encontrados, {igual} sin indice\npreparar {prepara} ms\nbuscar con indice {con_indice} us, sin indice {sin_indice} us", con.len())
}
// @fin

#[derive(Default)]
struct Estado {
    indice: Indice,
    trie: Trie,
    bloom: Bloom,
}

// Une lo que haya; si no hay nada, lo dice
fn o_nada(xs: Vec<String>, entre: &str) -> String {
    if xs.is_empty() { "nada".to_string() } else { xs.join(entre) }
}

impl Estado {
    fn haz(&mut self, orden: &str, a: &[&str]) -> String {
        let todo = a.join(" ");
        match orden {
            "normaliza" => palabras(&todo).join(" "),
            "doc" => {
                let texto = a[1..].join(" ");
                self.indice.agrega(num(a[0]), &texto);
                for p in palabras(&texto) {
                    self.trie.agrega(&p);
                    self.bloom.agrega(&p);
                }
                String::new()
            }
            "con" => o_nada(self.indice.con_todas(&todo).iter().map(|d| d.to_string()).collect(), " "),
            "busca" => o_nada(busca(&self.indice, &todo).iter().map(|(d, puntos)| format!("{d} {puntos}")).collect(), "\n"),
            "completa" => o_nada(self.trie.completa(a[0], 5), " "),
            "distancia" => distancia(a[0], a[1]).to_string(),
            "corrige" => corrige(&self.trie, a[0], 2),
            "quiza" => if self.bloom.quiza(a[0]) { "quiza" } else { "no" }.to_string(),
            "mide" => mide(num(a[0])),
            _ => "no conozco esa orden".to_string(),
        }
    }
}

fn num<T: std::str::FromStr + Default>(x: &str) -> T {
    x.parse().unwrap_or_default()
}

fn main() {
    let mut estado = Estado::default();
    for linea in std::io::stdin().lock().lines() {
        let linea = linea.unwrap();
        let partes: Vec<&str> = linea.split_whitespace().collect();
        if partes.is_empty() {
            continue;
        }
        let sale = estado.haz(partes[0], &partes[1..]);
        if !sale.is_empty() {
            println!("{sale}");
        }
    }
}
