// Visualizador de ordenamientos: solución.
use std::io::BufRead;

// @parte dibuja
fn dibuja(xs: &[i64]) -> String {
    let ancho = xs.iter().map(|x| x.to_string().len()).max().unwrap_or(0);
    let fila = |pinta: &dyn Fn(i64) -> String| {
        let celdas: Vec<String> = xs.iter().map(|&x| format!("{:>ancho$}", pinta(x))).collect();
        celdas.join(" ").trim_end().to_string()
    };
    let alto = xs.iter().copied().max().unwrap_or(0);
    let mut filas: Vec<String> = (1..=alto).rev() // de arriba abajo
        .map(|alto| fila(&|x| if x >= alto { "#" } else { " " }.to_string()))
        .collect();
    filas.push(fila(&|x| x.to_string()));
    filas.join("\n")
}
// @fin

// @parte registro
// Un arreglo que apunta todo lo que le hacen
struct Registro {
    xs: Vec<i64>,
    pasos: Vec<String>,
    comparaciones: usize,
    cambios: usize,
}

impl Registro {
    fn nuevo(xs: &[i64]) -> Self {
        Registro { xs: xs.to_vec(), pasos: vec![], comparaciones: 0, cambios: 0 }
    }

    fn menor(&mut self, i: usize, j: usize) -> bool {
        self.comparaciones += 1;
        self.pasos.push(format!("compara {i} {j}"));
        self.xs[i] < self.xs[j]
    }

    fn cambia(&mut self, i: usize, j: usize) {
        self.cambios += 1;
        self.pasos.push(format!("cambia {i} {j}"));
        self.xs.swap(i, j);
    }

    fn pon(&mut self, i: usize, x: i64) {
        self.cambios += 1;
        self.pasos.push(format!("pon {i} {x}"));
        self.xs[i] = x;
    }

    fn totales(&self) -> String {
        format!("comparaciones {} cambios {}", self.comparaciones, self.cambios)
    }
}
// @fin

// @parte sencillos
fn burbuja(r: &mut Registro) {
    for fin in (1..r.xs.len()).rev() {
        let mut hubo = false;
        for i in 0..fin {
            if r.menor(i + 1, i) {
                r.cambia(i, i + 1);
                hubo = true;
            }
        }
        if !hubo {
            return; // una pasada sin cambios: ya está
        }
    }
}

fn seleccion(r: &mut Registro) {
    for i in 0..r.xs.len().saturating_sub(1) {
        let mut m = i;
        for j in i + 1..r.xs.len() {
            if r.menor(j, m) {
                m = j;
            }
        }
        if m != i {
            r.cambia(i, m);
        }
    }
}

fn insercion(r: &mut Registro) {
    con_salto(r, 1);
}

fn con_salto(r: &mut Registro, salto: usize) {
    for i in salto..r.xs.len() {
        let mut j = i;
        while j >= salto && r.menor(j, j - salto) {
            r.cambia(j - salto, j);
            j -= salto;
        }
    }
}

fn shell(r: &mut Registro) {
    let mut salto = r.xs.len() / 2;
    while salto > 0 {
        con_salto(r, salto);
        salto /= 2;
    }
}
// @fin

// @parte rapidos
fn mezcla(r: &mut Registro, a: usize, b: usize) {
    if b - a < 2 {
        return;
    }
    let m = (a + b) / 2;
    mezcla(r, a, m);
    mezcla(r, m, b);
    let (mut sale, mut i, mut j) = (vec![], a, m);
    while i < m && j < b {
        if r.menor(j, i) {
            sale.push(r.xs[j]);
            j += 1;
        } else { // si empatan, el de la izquierda: estable
            sale.push(r.xs[i]);
            i += 1;
        }
    }
    sale.extend_from_slice(&r.xs[i..m]);
    sale.extend_from_slice(&r.xs[j..b]);
    for (k, x) in sale.into_iter().enumerate() {
        r.pon(a + k, x);
    }
}

// De a hasta b, sin contar b
fn rapido(r: &mut Registro, a: usize, b: usize) {
    if b - a < 2 {
        return;
    }
    let (pivote, mut frontera) = (b - 1, a);
    r.cambia((a + pivote) / 2, pivote); // el pivote, al final
    for i in a..pivote {
        if r.menor(i, pivote) {
            if i != frontera {
                r.cambia(i, frontera);
            }
            frontera += 1;
        }
    }
    r.cambia(frontera, pivote);
    rapido(r, a, frontera);
    rapido(r, frontera + 1, b);
}

fn baja(r: &mut Registro, mut i: usize, n: usize) {
    while 2 * i + 1 < n {
        let mut h = 2 * i + 1;
        if h + 1 < n && r.menor(h, h + 1) {
            h += 1; // el hijo mayor
        }
        if !r.menor(i, h) {
            return;
        }
        r.cambia(i, h);
        i = h;
    }
}

fn monticulo(r: &mut Registro) {
    let n = r.xs.len();
    for i in (0..n / 2).rev() {
        baja(r, i, n);
    }
    for fin in (1..n).rev() {
        r.cambia(0, fin);
        baja(r, 0, fin);
    }
}
// @fin

const SIETE: [(&str, fn(&mut Registro)); 7] = [
    ("burbuja", burbuja),
    ("seleccion", seleccion),
    ("insercion", insercion),
    ("shell", shell),
    ("mezcla", |r| mezcla(r, 0, r.xs.len())),
    ("rapido", |r| rapido(r, 0, r.xs.len())),
    ("monticulo", monticulo),
];

// @parte ordena
fn ordena(nombre: &str, xs: &[i64]) -> Registro {
    let mut r = Registro::nuevo(xs);
    for (suyo, hace) in SIETE {
        if suyo == nombre {
            hace(&mut r);
        }
    }
    r
}

fn orden_ordena(nombre: &str, xs: &[i64]) -> String {
    let r = ordena(nombre, xs);
    format!("datos {}\n{}\nfinal {}\n{}", une(xs), r.pasos.join("\n"), une(&r.xs), r.totales())
}
// @fin

// @parte datos
fn datos(tipo: &str, mut s: i64, n: usize) -> Vec<i64> {
    let mut azar = |tope: usize| {
        s = s * 48271 % 2147483647;
        s % tope as i64
    };
    let mut xs: Vec<i64> = (1..=n as i64).collect();
    match tipo {
        "azar" => xs.iter_mut().for_each(|x| *x = azar(n) + 1),
        "iguales" => xs.iter_mut().for_each(|x| *x = azar(3) + 1),
        "reves" => xs.reverse(),
        _ => for _ in 0..=n / 20 { // casi ordenados: unos pocos vecinos cambiados
            let i = azar(n - 1) as usize;
            xs.swap(i, i + 1);
        },
    }
    xs
}

fn compara(tipo: &str, s: i64, n: usize) -> String {
    let xs = datos(tipo, s, n);
    SIETE.map(|(nombre, _)| format!("{nombre} {}", ordena(nombre, &xs).totales())).join("\n")
}
// @fin

fn une(xs: &[i64]) -> String {
    xs.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" ")
}
fn numeros(xs: &[&str]) -> Vec<i64> {
    xs.iter().map(|x| num(x)).collect()
}

#[derive(Default)]
struct Estado; // aquí no hay nada que recordar de una orden a otra

impl Estado {
    fn haz(&mut self, orden: &str, a: &[&str]) -> String {
        match orden {
            "dibuja" => dibuja(&numeros(a)),
            "ordena" => orden_ordena(a[0], &numeros(&a[1..])),
            "cuenta" => ordena(a[0], &numeros(&a[1..])).totales(),
            "datos" => une(&datos(a[0], num(a[1]), num(a[2]))),
            "compara" => compara(a[0], num(a[1]), num(a[2])),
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
