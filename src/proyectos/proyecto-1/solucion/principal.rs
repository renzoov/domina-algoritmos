// Tu propia librería de estructuras: solución.
use std::cmp::Reverse;
use std::collections::{BTreeSet, BinaryHeap, HashMap};
use std::hint::black_box;
use std::io::BufRead;
use std::time::Instant;

// @parte arreglo
struct Arreglo<T> {
    casillas: Box<[Option<T>]>, // la memoria reservada: un Box no puede crecer
    n: usize,                   // las que se usan
}

fn vacias<T>(cuantas: usize) -> Box<[Option<T>]> {
    (0..cuantas).map(|_| None).collect()
}

impl<T> Default for Arreglo<T> {
    fn default() -> Self {
        Arreglo { casillas: vacias(4), n: 0 }
    }
}

impl<T> Arreglo<T> {
    fn agrega(&mut self, x: T) {
        if self.n == self.casillas.len() {
            let mut nuevas = vacias(2 * self.n);
            for i in 0..self.n {
                nuevas[i] = self.casillas[i].take(); // se muda: en Rust un dato tiene un solo dueño
            }
            self.casillas = nuevas;
        }
        self.casillas[self.n] = Some(x);
        self.n += 1;
    }

    fn lee(&self, i: usize) -> Option<&T> {
        self.casillas[..self.n].get(i)?.as_ref()
    }

    fn quita(&mut self) -> Option<T> {
        self.n = self.n.checked_sub(1)?;
        self.casillas[self.n].take()
    }
}
// @fin

// @parte lista
// Dos nodos que se apuntan entre sí tendrían dos dueños. Aquí los nodos viven en un Vec y se apuntan por su número
struct Nodo {
    dato: String,
    antes: usize,
    despues: usize,
}

struct Lista {
    nodos: Vec<Nodo>, // el 0 es la guardia, un nodo sin dato: une el final con el principio
    libres: Vec<usize>,
}

impl Default for Lista {
    fn default() -> Self {
        Lista { nodos: vec![Nodo { dato: String::new(), antes: 0, despues: 0 }], libres: vec![] }
    }
}

impl Lista {
    fn entre(&mut self, antes: usize, dato: &str, despues: usize) {
        let nodo = Nodo { dato: dato.to_string(), antes, despues };
        let n = self.libres.pop().unwrap_or(self.nodos.len());
        if n == self.nodos.len() {
            self.nodos.push(nodo);
        } else {
            self.nodos[n] = nodo; // el sitio de uno que se quitó
        }
        self.nodos[antes].despues = n;
        self.nodos[despues].antes = n;
    }
    fn al_inicio(&mut self, dato: &str) {
        self.entre(0, dato, self.nodos[0].despues);
    }
    fn al_final(&mut self, dato: &str) {
        self.entre(self.nodos[0].antes, dato, 0);
    }

    fn quita(&mut self, dato: &str) -> bool {
        let mut n = self.nodos[0].despues;
        while n != 0 && self.nodos[n].dato != dato {
            n = self.nodos[n].despues;
        }
        if n == 0 {
            return false;
        }
        let (antes, despues) = (self.nodos[n].antes, self.nodos[n].despues);
        self.nodos[antes].despues = despues;
        self.nodos[despues].antes = antes;
        self.libres.push(n);
        true
    }

    fn datos(&self, al_reves: bool) -> Vec<&str> {
        let sigue = |n: usize| if al_reves { self.nodos[n].antes } else { self.nodos[n].despues };
        let mut sale = vec![];
        let mut n = sigue(0);
        while n != 0 {
            sale.push(self.nodos[n].dato.as_str());
            n = sigue(n);
        }
        sale
    }
}
// @fin

// @parte tabla
struct Tabla<V> {
    cubetas: Vec<Vec<(String, V)>>,
    n: usize,
}

impl<V> Default for Tabla<V> {
    fn default() -> Self {
        Tabla { cubetas: (0..8).map(|_| vec![]).collect(), n: 0 }
    }
}

impl<V> Tabla<V> {
    // El número de la cubeta que le toca
    fn cubeta(&self, llave: &str) -> usize {
        let mut h: u32 = 0;
        for b in llave.bytes() {
            h = h.wrapping_mul(31).wrapping_add(b as u32); // wrapping: da la vuelta al pasar de 2^32
        }
        h as usize % self.cubetas.len()
    }

    fn pon(&mut self, llave: &str, valor: V) -> bool {
        let c = self.cubeta(llave);
        if let Some(par) = self.cubetas[c].iter_mut().find(|p| p.0 == llave) {
            par.1 = valor;
            return false;
        }
        self.cubetas[c].push((llave.to_string(), valor));
        self.n += 1;
        if 4 * self.n > 3 * self.cubetas.len() {
            self.crece();
        }
        true
    }

    fn crece(&mut self) {
        let nuevas = (0..2 * self.cubetas.len()).map(|_| vec![]).collect();
        let viejas = std::mem::replace(&mut self.cubetas, nuevas);
        for par in viejas.into_iter().flatten() {
            let c = self.cubeta(&par.0); // cada llave cambia de sitio
            self.cubetas[c].push(par);
        }
    }

    fn lee(&self, llave: &str) -> Option<&V> {
        self.cubetas[self.cubeta(llave)].iter().find(|p| p.0 == llave).map(|p| &p.1)
    }

    fn borra(&mut self, llave: &str) -> bool {
        let c = self.cubeta(llave);
        let Some(i) = self.cubetas[c].iter().position(|p| p.0 == llave) else { return false };
        self.cubetas[c].swap_remove(i); // el último ocupa su lugar
        self.n -= 1;
        true
    }
}
// @fin

// @parte monticulo
#[derive(Default)]
struct Monticulo {
    xs: Vec<i64>,
}

impl Monticulo {
    fn mete(&mut self, x: i64) {
        self.xs.push(x);
        let mut i = self.xs.len() - 1;
        while i > 0 && self.xs[i] < self.xs[(i - 1) / 2] { // sube mientras gane a su padre
            self.xs.swap(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }

    fn saca(&mut self) -> Option<i64> {
        if self.xs.is_empty() {
            return None;
        }
        let menor = self.xs.swap_remove(0); // el último pasa arriba
        let mut i = 0;
        loop { // baja por el hijo menor
            let mut m = i;
            for h in [2 * i + 1, 2 * i + 2] {
                if h < self.xs.len() && self.xs[h] < self.xs[m] {
                    m = h;
                }
            }
            if m == i {
                return Some(menor);
            }
            self.xs.swap(i, m);
            i = m;
        }
    }
}
// @fin

// @parte arbol
type Rama = Option<Box<Hoja>>;

struct Hoja {
    x: i64,
    izq: Rama,
    der: Rama,
    alto: i32,
}

fn alto(n: &Rama) -> i32 {
    n.as_ref().map_or(0, |n| n.alto)
}
fn mide_alto(mut n: Box<Hoja>) -> Box<Hoja> {
    n.alto = 1 + alto(&n.izq).max(alto(&n.der));
    n
}
fn gira_derecha(mut n: Box<Hoja>) -> Box<Hoja> {
    let mut s = n.izq.take().unwrap();
    n.izq = s.der.take();
    s.der = Some(mide_alto(n));
    mide_alto(s)
}
fn gira_izquierda(mut n: Box<Hoja>) -> Box<Hoja> {
    let mut s = n.der.take().unwrap();
    n.der = s.izq.take();
    s.izq = Some(mide_alto(n));
    mide_alto(s)
}

// Se queda con la rama y devuelve la nueva
fn mete(n: Rama, x: i64) -> Box<Hoja> {
    let Some(mut n) = n else { return Box::new(Hoja { x, izq: None, der: None, alto: 1 }) };
    if x < n.x {
        n.izq = Some(mete(n.izq.take(), x));
    } else if x > n.x {
        n.der = Some(mete(n.der.take(), x));
    }
    n = mide_alto(n);
    if alto(&n.izq) - alto(&n.der) > 1 {
        n.izq = n.izq.map(|s| if alto(&s.der) > alto(&s.izq) { gira_izquierda(s) } else { s }); // en zigzag: primero se endereza
        return gira_derecha(n);
    }
    if alto(&n.der) - alto(&n.izq) > 1 {
        n.der = n.der.map(|s| if alto(&s.izq) > alto(&s.der) { gira_derecha(s) } else { s });
        return gira_izquierda(n);
    }
    n
}

fn esta(mut rama: &Rama, x: i64) -> bool {
    while let Some(n) = rama {
        if n.x == x {
            return true;
        }
        rama = if x < n.x { &n.izq } else { &n.der };
    }
    false
}
fn en_orden(rama: &Rama) -> Vec<i64> {
    rama.as_ref().map_or(vec![], |n| [en_orden(&n.izq), vec![n.x], en_orden(&n.der)].concat())
}
// @fin

// @parte azar
fn azar(mut s: i64, n: usize) -> String {
    let (mut tabla, mut suya) = (Tabla::default(), HashMap::new());
    let (mut mio, mut suyo) = (Monticulo::default(), BinaryHeap::new()); // el de Rust saca el mayor: Reverse le da la vuelta
    let (mut raiz, mut conjunto) = (None, BTreeSet::new());
    for paso in 0..n {
        s = s * 48271 % 2147483647;
        let (que, x) = (s % 5, s / 5 % 100); // pocas llaves: se repiten y se borran
        let k = x.to_string();
        if que < 2 {
            tabla.pon(&k, paso);
            suya.insert(k.clone(), paso);
            raiz = Some(mete(raiz, x));
            conjunto.insert(x);
        } else if que == 2 {
            if tabla.borra(&k) != suya.remove(&k).is_some() {
                return format!("la tabla falla al borrar en el paso {paso}");
            }
        } else if que == 3 || suyo.is_empty() {
            mio.mete(x);
            suyo.push(Reverse(x));
        } else if mio.saca() != suyo.pop().map(|x| x.0) {
            return format!("el monticulo falla en el paso {paso}");
        }
        if tabla.lee(&k) != suya.get(&k) || tabla.n != suya.len() {
            return format!("la tabla falla en el paso {paso}");
        }
        if esta(&raiz, x) != conjunto.contains(&x) {
            return format!("el arbol falla en el paso {paso}");
        }
    }
    let bien = en_orden(&raiz).iter().eq(&conjunto);
    if bien { "bien" } else { "el arbol no esta en orden" }.to_string()
}
// @fin

// @parte mide
// black_box evita que el compilador se salte un trabajo que nadie usa
fn cronometra<R>(hace: impl Fn() -> R) -> u128 {
    let una = |_| {
        let t = Instant::now();
        black_box(hace());
        t.elapsed().as_millis()
    };
    (0..3).map(una).min().unwrap() // el mejor de tres: menos ruido
}

fn mide(n: usize) -> String {
    let datos: Vec<i64> = (0..n as i64).map(|i| i * 48271 % 65537).collect();
    let mia = cronometra(|| {
        let mut t = Tabla::default();
        (0..n).for_each(|i| { t.pon(&i.to_string(), i); });
        t
    });
    let suya = cronometra(|| (0..n).map(|i| (i.to_string(), i)).collect::<HashMap<_, _>>());
    let mio = cronometra(|| {
        let mut m = Monticulo::default();
        datos.iter().for_each(|&x| m.mete(x));
        while m.saca().is_some() {}
    });
    let suyo = cronometra(|| {
        let mut m = BinaryHeap::new();
        datos.iter().for_each(|&x| m.push(Reverse(x)));
        while m.pop().is_some() {}
    });
    format!("tabla: la mia {mia} ms, la del lenguaje {suya} ms\nmonticulo: el mio {mio} ms, el del lenguaje {suyo} ms")
}
// @fin

#[derive(Default)]
struct Estado {
    arreglo: Arreglo<String>,
    lista: Lista,
    tabla: Tabla<String>,
    monticulo: Monticulo,
    arbol: Rama,
}

fn si(x: bool) -> String {
    if x { "si" } else { "no" }.to_string()
}
// Une con espacios; si no hay nada, dice que está vacío
fn une<T: ToString>(xs: impl IntoIterator<Item = T>, vacio: &str) -> String {
    let xs: Vec<String> = xs.into_iter().map(|x| x.to_string()).collect();
    if xs.is_empty() { vacio.to_string() } else { xs.join(" ") }
}

impl Estado {
    fn haz(&mut self, orden: &str, a: &[&str]) -> String {
        match (orden, a[0]) {
            ("arreglo", "agrega") => {
                a[1..].iter().for_each(|x| self.arreglo.agrega(x.to_string()));
                format!("tamano {} capacidad {}", self.arreglo.n, self.arreglo.casillas.len())
            }
            ("arreglo", "lee") => self.arreglo.lee(num(a[1])).cloned().unwrap_or("fuera".to_string()),
            ("arreglo", "quita") => self.arreglo.quita().unwrap_or("vacio".to_string()),
            ("arreglo", _) => une(self.arreglo.casillas.iter().flatten(), "vacio"),
            ("lista", "inicio") => {
                self.lista.al_inicio(a[1]);
                String::new()
            }
            ("lista", "final") => {
                self.lista.al_final(a[1]);
                String::new()
            }
            ("lista", "quita") => si(self.lista.quita(a[1])),
            ("lista", que) => une(self.lista.datos(que == "reves"), "vacia"),
            ("tabla", "pon") => if self.tabla.pon(a[1], a[2].to_string()) { "nueva" } else { "cambiada" }.to_string(),
            ("tabla", "lee") => self.tabla.lee(a[1]).cloned().unwrap_or("no esta".to_string()),
            ("tabla", "borra") => si(self.tabla.borra(a[1])),
            ("tabla", _) => format!("{} de {}", self.tabla.n, self.tabla.cubetas.len()),
            ("monticulo", "mete") => {
                a[1..].iter().for_each(|x| self.monticulo.mete(num(x)));
                String::new()
            }
            ("monticulo", "muestra") => une(&self.monticulo.xs, "vacio"),
            ("monticulo", "mira") => une(self.monticulo.xs.first(), "vacio"),
            ("monticulo", _) => une(self.monticulo.saca(), "vacio"),
            ("arbol", "mete") => {
                for x in &a[1..] {
                    self.arbol = Some(mete(self.arbol.take(), num(x)));
                }
                String::new()
            }
            ("arbol", "esta") => si(esta(&self.arbol, num(a[1]))),
            ("arbol", "altura") => alto(&self.arbol).to_string(),
            ("arbol", _) => une(en_orden(&self.arbol), ""),
            ("azar", s) => azar(num(s), num(a[1])),
            ("mide", n) => mide(num(n)),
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
