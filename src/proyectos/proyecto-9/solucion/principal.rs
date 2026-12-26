// Red social: solución.
use std::cmp::Reverse;
use std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};
use std::io::BufRead;
use std::time::Instant;

// @parte red
type Grafo = BTreeMap<String, BTreeSet<String>>; // persona -> conjunto de personas, en orden

// Un grafo sin dirección para las amistades y otro dirigido para los seguimientos
#[derive(Default)]
struct Red {
    de: Grafo,
    sigue_a: Grafo,
}

impl Red {
    fn persona(&mut self, a: &str) {
        self.de.entry(a.to_string()).or_default();
        self.sigue_a.entry(a.to_string()).or_default();
    }

    fn amigos(&mut self, a: &str, b: &str) {
        self.persona(a);
        self.persona(b);
        if a != b { // nadie es amigo de sí mismo
            self.de.get_mut(a).unwrap().insert(b.to_string());
            self.de.get_mut(b).unwrap().insert(a.to_string());
        }
    }

    fn fuera(&mut self, a: &str, b: &str) -> bool {
        if let Some(suyas) = self.de.get_mut(b) {
            suyas.remove(a);
        }
        self.de.get_mut(a).is_some_and(|x| x.remove(b))
    }

    fn sigue(&mut self, a: &str, b: &str) {
        self.persona(a);
        self.persona(b);
        if a != b {
            self.sigue_a.get_mut(a).unwrap().insert(b.to_string());
        }
    }
}
// @fin

// @parte comunes
// Los conjuntos de Rust ya saben cruzarse: intersection recorre los dos a la vez, o el corto si el otro es mucho más largo
fn comunes<'a>(red: &'a Red, a: &str, b: &str) -> Vec<&'a str> {
    red.de[a].intersection(&red.de[b]).map(String::as_str).collect()
}
// @fin

// @parte grados
// Las personas de a hasta b por el camino más corto, o nada
fn camino<'a>(red: &'a Red, a: &'a str, b: &'a str) -> Vec<&'a str> {
    let (mut viene, mut cola, mut n) = (HashMap::from([(a, None)]), vec![a], 0);
    while n < cola.len() && !viene.contains_key(b) {
        let x = cola[n];
        for y in &red.de[x] {
            if !viene.contains_key(y.as_str()) {
                viene.insert(y, Some(x));
                cola.push(y);
            }
        }
        n += 1;
    }
    if !viene.contains_key(b) {
        return vec![];
    }
    let mut sale: Vec<&str> = std::iter::successors(Some(b), |x| viene[x]).collect();
    sale.reverse();
    sale
}

// Cuántas personas hay a 0, 1, 2… pasos
fn alcance(red: &Red, a: &str) -> Vec<usize> {
    let (mut vistas, mut ola, mut sale) = (HashSet::from([a]), vec![a], vec![]);
    while !ola.is_empty() {
        sale.push(ola.len());
        ola = ola.iter().flat_map(|&x| &red.de[x]).map(String::as_str).filter(|&y| vistas.insert(y)).collect();
    }
    sale
}
// @fin

type Puntos<'a> = Vec<(&'a str, i64)>;

// Las n primeras. Si empatan, por orden alfabético
fn primeras<'a>(puntos: impl IntoIterator<Item = (&'a str, i64)>, n: usize) -> Puntos<'a> {
    let mut sale: Puntos = puntos.into_iter().collect();
    sale.sort_by_key(|&(quien, p)| (Reverse(p), quien));
    sale.truncate(n);
    sale
}

// @parte sugiere
// Amigos de mis amigos, por cuántas amistades tenemos en común
fn sugiere<'a>(red: &'a Red, a: &str, n: usize) -> Puntos<'a> {
    let (mias, mut puntos) = (&red.de[a], HashMap::new());
    for z in mias.iter().flat_map(|y| &red.de[y]) {
        if z != a && !mias.contains(z) {
            *puntos.entry(z.as_str()).or_default() += 1;
        }
    }
    primeras(puntos, n)
}
// @fin

// @parte grupos
fn busca<'a>(jefe: &mut HashMap<&'a str, &'a str>, mut a: &'a str) -> &'a str {
    while jefe[a] != a {
        let abuelo = jefe[jefe[a]];
        jefe.insert(a, abuelo);
        a = abuelo;
    }
    a
}

fn grupos(red: &Red) -> Vec<Vec<&str>> {
    let mut jefe: HashMap<&str, &str> = red.de.keys().map(|a| (a.as_str(), a.as_str())).collect();
    for (a, suyas) in &red.de {
        for b in suyas {
            let (x, y) = (busca(&mut jefe, a), busca(&mut jefe, b));
            jefe.insert(x, y);
        }
    }
    let mut juntos: HashMap<&str, Vec<&str>> = HashMap::new();
    for a in red.de.keys() {
        juntos.entry(busca(&mut jefe, a)).or_default().push(a);
    }
    let mut sale: Vec<Vec<&str>> = juntos.into_values().collect();
    sale.sort_by_key(|g| (Reverse(g.len()), g[0]));
    sale
}
// @fin

// @parte puentes
// Un DFS con pila. bajo[x]: lo más arriba que se llega desde x sin volver por donde se vino
fn puentes(red: &Red) -> Vec<String> {
    let (mut entra, mut bajo, mut sale) = (HashMap::new(), HashMap::new(), vec![]);
    for raiz in red.de.keys() {
        if entra.contains_key(raiz) {
            continue;
        }
        bajo.insert(raiz, entra.len());
        entra.insert(raiz, entra.len());
        let mut pila = vec![(raiz, None, red.de[raiz].iter())]; // persona, de dónde se vino y las que le quedan por mirar
        while let Some((x, padre, quedan)) = pila.last_mut() {
            let (x, padre) = (*x, *padre);
            if let Some(y) = quedan.next() {
                if !entra.contains_key(y) {
                    bajo.insert(y, entra.len());
                    entra.insert(y, entra.len());
                    pila.push((y, Some(x), red.de[y].iter()));
                } else if Some(y) != padre {
                    bajo.insert(x, bajo[x].min(entra[y]));
                }
                continue;
            }
            pila.pop();
            let Some(p) = padre else { continue };
            bajo.insert(p, bajo[p].min(bajo[x]));
            if bajo[x] > entra[p] {
                sale.push(format!("{} {}", x.min(p), x.max(p))); // de x no se sube más allá: es la única unión
            }
        }
    }
    sale.sort();
    sale
}
// @fin

// @parte influyentes
// Cada persona reparte sus puntos entre las que sigue. Un poco se reparte entre todas
fn pagerank(red: &Red, vueltas: usize, salta: f64) -> BTreeMap<&str, f64> {
    let n = red.sigue_a.len() as f64;
    let mut puntos: BTreeMap<&str, f64> = red.sigue_a.keys().map(|a| (a.as_str(), 1.0 / n)).collect();
    for _ in 0..vueltas {
        let sueltos: f64 = puntos.iter().filter(|(a, _)| red.sigue_a[**a].is_empty()).map(|x| x.1).sum(); // quien no sigue a nadie, reparte a todas
        let mut nuevos: BTreeMap<&str, f64> = puntos.keys().map(|&a| (a, salta / n + (1.0 - salta) * sueltos / n)).collect();
        for (a, p) in puntos {
            let suyas = &red.sigue_a[a];
            for b in suyas {
                *nuevos.get_mut(b.as_str()).unwrap() += (1.0 - salta) * p / suyas.len() as f64;
            }
        }
        puntos = nuevos;
    }
    puntos
}

fn influyentes(red: &Red, n: usize) -> Puntos<'_> {
    primeras(pagerank(red, 50, 0.15).into_iter().map(|(a, p)| (a, (1000.0 * p + 0.5).floor() as i64)), n)
}
// @fin

struct Azar(i64);

impl Azar {
    fn hasta(&mut self, tope: usize) -> usize {
        self.0 = self.0 * 48271 % 2147483647;
        self.0 as usize % tope
    }
}

// @parte azar
// Todas con todas, probando a pasar por cada persona. Lento y difícil de hacer mal
fn distancias(red: &Red, gente: &[String]) -> Vec<Vec<usize>> {
    let una = |a: &String, b: &String| if a == b { 0 } else if red.de[a].contains(b) { 1 } else { 99 };
    let mut d: Vec<Vec<usize>> = gente.iter().map(|a| gente.iter().map(|b| una(a, b)).collect()).collect();
    for k in 0..d.len() {
        for a in 0..d.len() {
            for b in 0..d.len() {
                d[a][b] = d[a][b].min(d[a][k] + d[k][b]);
            }
        }
    }
    d
}

fn prueba_azar(mut azar: Azar, n: usize) -> String {
    for _ in 0..n {
        let (mut red, cuantas) = (Red::default(), 2 + azar.hasta(8));
        for i in 0..cuantas {
            red.persona(&format!("p{i}"));
        }
        for _ in 0..azar.hasta(2 * cuantas) {
            red.amigos(&format!("p{}", azar.hasta(cuantas)), &format!("p{}", azar.hasta(cuantas)));
        }
        if let Some(mal) = revisa(&mut red) {
            return format!("falla {mal}: {:?}", amistades(&red));
        }
    }
    "bien".to_string()
}

fn amistades(red: &Red) -> Vec<(String, String)> {
    red.de.iter().flat_map(|(a, suyas)| suyas.iter().filter(move |b| a < *b).map(move |b| (a.clone(), b.clone()))).collect()
}

fn revisa(red: &mut Red) -> Option<&'static str> {
    let gente: Vec<String> = red.de.keys().cloned().collect();
    let (d, mut juntos) = (distancias(red, &gente), BTreeSet::new());
    for (i, a) in gente.iter().enumerate() {
        let a_distancia = |vale: &dyn Fn(usize) -> bool| -> Vec<&str> { (0..gente.len()).filter(|&j| vale(d[i][j])).map(|j| gente[j].as_str()).collect() };
        for (j, b) in gente.iter().enumerate() {
            if camino(red, a, b).len() != if d[i][j] < 99 { d[i][j] + 1 } else { 0 } {
                return Some("grados");
            }
        }
        if alcance(red, a).iter().enumerate().any(|(pasos, &k)| k != a_distancia(&|x| x == pasos).len()) {
            return Some("alcance");
        }
        let dos = a_distancia(&|x| x == 2).into_iter().map(|b| (b, comunes(red, a, b).len() as i64));
        if sugiere(red, a, 99) != primeras(dos, 99) {
            return Some("sugiere");
        }
        juntos.insert(a_distancia(&|x| x < 99));
    }
    if BTreeSet::from_iter(grupos(red)) != juntos {
        return Some("grupos");
    }
    let suyos = puentes(red);
    let rompen: Vec<String> = amistades(red).into_iter().filter(|(a, b)| parte(red, a, b)).map(|(a, b)| format!("{a} {b}")).collect();
    (suyos != rompen).then_some("puentes")
}

// ¿Hay más grupos si se rompe esta amistad?
fn parte(red: &mut Red, a: &str, b: &str) -> bool {
    let antes = grupos(red).len();
    red.fuera(a, b);
    let despues = grupos(red).len();
    red.amigos(a, b);
    despues > antes
}
// @fin

// @parte mide
fn mide(mut azar: Azar, n: usize) -> String {
    let mut red = Red::default();
    for i in 0..n {
        red.persona(&format!("p{i}"));
    }
    for _ in 0..5 * n {
        let (a, b) = (azar.hasta(n), azar.hasta(n));
        red.amigos(&format!("p{a}"), &format!("p{b}"));
        red.sigue(&format!("p{a}"), &format!("p{}", b * b / n)); // los números bajos salen más: son las famosas
    }
    let uno = |nombre: &str, hace: &dyn Fn() -> String| {
        let t = Instant::now();
        let r = hace();
        format!("{nombre}: {r}, {:.1} ms", t.elapsed().as_secs_f64() * 1000.0)
    };
    [
        uno("grados", &|| format!("{} pasos", camino(&red, "p0", "p1").len() as i64 - 1)),
        uno("alcance", &|| une(&alcance(&red, "p0"), " ")),
        uno("sugiere", &|| une(sugiere(&red, "p0", 1).iter().map(|x| x.1), "")),
        uno("grupos", &|| grupos(&red).len().to_string()),
        uno("puentes", &|| puentes(&red).len().to_string()),
        uno("influyentes", &|| influyentes(&red, 1)[0].0.to_string()),
    ].join("\n")
}
// @fin

fn une<T: ToString>(xs: impl IntoIterator<Item = T>, entre: &str) -> String {
    xs.into_iter().map(|x| x.to_string()).collect::<Vec<_>>().join(entre)
}
fn en_lineas(xs: &Puntos) -> String {
    une(xs.iter().map(|(quien, p)| format!("{quien} {p}")), "\n")
}
fn o(sale: String, vacio: &str) -> String {
    if sale.is_empty() { vacio.to_string() } else { sale }
}
fn total(g: &Grafo) -> usize {
    g.values().map(|x| x.len()).sum()
}

#[derive(Default)]
struct Estado {
    red: Red,
}

impl Estado {
    fn haz(&mut self, orden: &str, a: &[&str]) -> String {
        let nombres = match orden { // cuántas personas tienen que existir
            "comunes" | "grados" | "fuera" => 2,
            "de" | "alcance" | "sugiere" => 1,
            _ => 0,
        };
        if let Some(falta) = a.iter().take(nombres).find(|x| !self.red.de.contains_key(**x)) {
            return format!("no conozco a {falta}");
        }
        match orden {
            "carga" => {
                self.red = Red::default();
                for linea in std::fs::read_to_string(a[0]).expect("no se puede leer el archivo").lines() {
                    let partes: Vec<&str> = linea.split_whitespace().collect();
                    if !partes.is_empty() {
                        self.haz(partes[0], &partes[1..]);
                    }
                }
                self.responde("datos", &[])
            }
            "amigos" => {
                self.red.amigos(a[0], a[1]);
                String::new()
            }
            "sigue" => {
                self.red.sigue(a[0], a[1]);
                String::new()
            }
            "fuera" => if self.red.fuera(a[0], a[1]) { "si" } else { "no" }.to_string(),
            _ => self.responde(orden, a),
        }
    }

    fn responde(&self, orden: &str, a: &[&str]) -> String {
        let red = &self.red;
        match orden {
            "de" => o(une(&red.de[a[0]], " "), "nadie"),
            "datos" => format!("{} personas, {} amistades, {} seguimientos", red.de.len(), total(&red.de) / 2, total(&red.sigue_a)),
            "comunes" => o(comunes(red, a[0], a[1]).join(" "), "ninguna"),
            "grados" => {
                let c = camino(red, a[0], a[1]);
                if c.is_empty() { "no estan unidos".to_string() } else { format!("{}: {}", c.len() - 1, c.join(" ")) }
            }
            "alcance" => une(alcance(red, a[0]), " "),
            "sugiere" => o(en_lineas(&sugiere(red, a[0], num(a[1]))), "nadie"),
            "grupos" => une(grupos(red).iter().map(|g| format!("{}: {}", g.len(), g.join(" "))), "\n"),
            "puentes" => o(puentes(red).join("\n"), "ninguno"),
            "influyentes" => en_lineas(&influyentes(red, num(a[0]))),
            "azar" => prueba_azar(Azar(num(a[0])), num(a[1])),
            "mide" => mide(Azar(num(a[0])), num(a[1])),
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
