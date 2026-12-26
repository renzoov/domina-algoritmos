// Base de datos clave-valor: solución.
use std::cell::RefCell;
use std::collections::{BTreeMap, BTreeSet, VecDeque};
use std::fs::{File, OpenOptions, remove_file};
use std::io::{BufRead, Read, Seek, SeekFrom, Write};
use std::rc::Rc;
use std::time::Instant;

#[derive(Clone, Copy)]
struct Azar(i64);

impl Azar {
    fn hasta(&mut self, tope: usize) -> usize {
        self.0 = self.0 * 48271 % 2147483647;
        self.0 as usize % tope
    }
    fn clave(&mut self, tope: usize) -> String {
        format!("k{:06}", self.hasta(tope))
    }
    fn claves(&mut self, n: usize) -> Vec<String> {
        (0..n).map(|_| self.clave(1000000)).collect()
    }
}

type Pareja = (String, String);

// Lo que saben hacer los tres
trait Almacen {
    fn pon(&mut self, clave: &str, valor: &str);
    fn dame(&mut self, clave: &str) -> Option<String>;
    fn borra(&mut self, clave: &str) -> bool;
    fn rango(&mut self, desde: &str, hasta: &str) -> Vec<Pareja>;
    fn cuantas(&self) -> usize;
    fn datos(&mut self) -> String;
    fn trabajo(&self) -> usize;
    fn cierra(&mut self) {}
    fn cabe(&self, _clave: &str, _valor: &str) -> bool {
        true
    }
}

// @parte hash
// Cubetas con listas. Cuando hay más de 3 claves por cada 4 cubetas, el doble de cubetas
struct Hash {
    cubetas: Vec<Vec<Pareja>>,
    cuantas: usize,
    miradas: usize,
}

impl Hash {
    fn nuevo() -> Self {
        Hash { cubetas: vec![vec![]; 8], cuantas: 0, miradas: 0 }
    }

    fn cubeta(&self, clave: &str) -> usize {
        clave.bytes().fold(0, |h, b| (h * 31 + b as usize) % 1000003) % self.cubetas.len()
    }

    // Su cubeta y su lugar en ella, si está
    fn busca(&mut self, clave: &str) -> (usize, Option<usize>) {
        let c = self.cubeta(clave);
        let donde = self.cubetas[c].iter().position(|p| p.0 == clave);
        self.miradas += donde.map_or(self.cubetas[c].len(), |i| i + 1);
        (c, donde)
    }
}

impl Almacen for Hash {
    fn pon(&mut self, clave: &str, valor: &str) {
        let (c, donde) = self.busca(clave);
        if let Some(i) = donde {
            self.cubetas[c][i].1 = valor.to_string();
            return;
        }
        self.cubetas[c].push((clave.to_string(), valor.to_string()));
        self.cuantas += 1;
        if self.cuantas * 4 > self.cubetas.len() * 3 {
            let nuevas = vec![vec![]; 2 * self.cubetas.len()];
            for p in std::mem::replace(&mut self.cubetas, nuevas).into_iter().flatten() {
                let c = self.cubeta(&p.0); // cada una puede cambiar de cubeta
                self.cubetas[c].push(p);
            }
        }
    }

    fn dame(&mut self, clave: &str) -> Option<String> {
        let (c, donde) = self.busca(clave);
        donde.map(|i| self.cubetas[c][i].1.clone())
    }

    fn borra(&mut self, clave: &str) -> bool {
        let (c, Some(i)) = self.busca(clave) else { return false };
        self.cubetas[c].remove(i);
        self.cuantas -= 1;
        true
    }

    // Aquí no hay orden: hay que mirarlas todas
    fn rango(&mut self, desde: &str, hasta: &str) -> Vec<Pareja> {
        self.miradas += self.cuantas;
        let mut sale: Vec<Pareja> = self.cubetas.iter().flatten().filter(|p| desde <= p.0.as_str() && p.0.as_str() <= hasta).cloned().collect();
        sale.sort();
        sale
    }

    fn datos(&mut self) -> String {
        let llena = self.cubetas.iter().map(Vec::len).max().unwrap_or(0);
        format!("{} claves, {} cubetas, la mas llena {llena}", self.cuantas, self.cubetas.len())
    }
    fn cuantas(&self) -> usize {
        self.cuantas
    }
    fn trabajo(&self) -> usize {
        self.miradas
    }
}
// @fin

// @parte skip
#[derive(Default)]
struct Nodo {
    clave: String,
    valor: String,
    sigue: Vec<usize>, // un siguiente por nivel; 0 es que no hay
}

// Lista ordenada con atajos. Los nodos viven en un Vec y se apuntan por su número; el 0 es la cabeza
struct Skip {
    nodos: Vec<Nodo>,
    cuantas: usize,
    miradas: usize,
    azar: Azar,
}

impl Skip {
    fn nueva(azar: Azar) -> Self {
        Skip { nodos: vec![Nodo { sigue: vec![0], ..Default::default() }], cuantas: 0, miradas: 0, azar }
    }

    // En cada nivel, el último nodo con clave menor
    fn antes(&mut self, clave: &str) -> Vec<usize> {
        let (mut sale, mut nodo) = (vec![0; self.nodos[0].sigue.len()], 0);
        for nivel in (0..sale.len()).rev() {
            loop {
                let otro = self.nodos[nodo].sigue[nivel];
                if otro == 0 {
                    break;
                }
                self.miradas += 1;
                if self.nodos[otro].clave.as_str() >= clave {
                    break;
                }
                nodo = otro;
            }
            sale[nivel] = nodo;
        }
        sale
    }

    // Los previos de cada nivel y el nodo, si está
    fn busca(&mut self, clave: &str) -> (Vec<usize>, Option<usize>) {
        let previos = self.antes(clave);
        let nodo = self.nodos[previos[0]].sigue[0];
        (previos, (nodo != 0 && self.nodos[nodo].clave == clave).then_some(nodo))
    }
}

impl Almacen for Skip {
    fn pon(&mut self, clave: &str, valor: &str) {
        let (mut previos, esta) = self.busca(clave);
        if let Some(nodo) = esta {
            self.nodos[nodo].valor = valor.to_string();
            return;
        }
        let (mut alto, nuevo) = (1, self.nodos.len());
        while alto < 16 && self.azar.hasta(2) > 0 {
            alto += 1; // cara o cruz para subir un nivel
        }
        while previos.len() < alto { // niveles que estrena
            self.nodos[0].sigue.push(0);
            previos.push(0);
        }
        let sigue = (0..alto).map(|nivel| std::mem::replace(&mut self.nodos[previos[nivel]].sigue[nivel], nuevo)).collect();
        self.nodos.push(Nodo { clave: clave.to_string(), valor: valor.to_string(), sigue });
        self.cuantas += 1;
    }

    fn dame(&mut self, clave: &str) -> Option<String> {
        self.busca(clave).1.map(|nodo| self.nodos[nodo].valor.clone())
    }

    fn borra(&mut self, clave: &str) -> bool {
        let (previos, Some(nodo)) = self.busca(clave) else { return false };
        for (nivel, otro) in std::mem::take(&mut self.nodos[nodo].sigue).into_iter().enumerate() {
            self.nodos[previos[nivel]].sigue[nivel] = otro;
        }
        self.cuantas -= 1;
        true
    }
    // @fin

    // @parte rango
    // Se busca la primera y se sigue por el nivel de abajo
    fn rango(&mut self, desde: &str, hasta: &str) -> Vec<Pareja> {
        let (mut sale, previo) = (vec![], self.antes(desde)[0]);
        let mut nodo = self.nodos[previo].sigue[0];
        while nodo != 0 && self.nodos[nodo].clave.as_str() <= hasta {
            self.miradas += 1;
            sale.push((self.nodos[nodo].clave.clone(), self.nodos[nodo].valor.clone()));
            nodo = self.nodos[nodo].sigue[0];
        }
        sale
    }
    // @fin

    fn datos(&mut self) -> String {
        format!("{} claves, {} niveles", self.cuantas, self.nodos[0].sigue.len())
    }
    fn cuantas(&self) -> usize {
        self.cuantas
    }
    fn trabajo(&self) -> usize {
        self.miradas
    }
}

// @parte pagina
const LARGO_CLAVE: usize = 15;
const LARGO_VALOR: usize = 31; // y un byte más, que dice cuánto se usa

// Una página. En una hoja, valores y la hoja siguiente. En un nodo interno, hijos
#[derive(Default)]
struct Pagina {
    numero: usize,
    hoja: bool,
    sucio: bool,
    claves: Vec<String>,
    valores: Vec<String>,
    hijos: Vec<usize>,
    sigue: usize,
}

fn pon_texto(b: &mut [u8], texto: &str) {
    b[0] = texto.len() as u8;
    b[1..=texto.len()].copy_from_slice(texto.as_bytes());
}
fn lee_texto(b: &[u8]) -> String {
    String::from_utf8_lossy(&b[1..=b[0] as usize]).to_string()
}
fn pon_numero(b: &mut [u8], n: usize) {
    b[..4].copy_from_slice(&(n as u32).to_be_bytes());
}
fn lee_numero(b: &[u8]) -> usize {
    u32::from_be_bytes([b[0], b[1], b[2], b[3]]) as usize
}

impl Pagina {
    fn ancho(&self) -> usize { // bytes por clave
        if self.hoja { 48 } else { 20 }
    }

    fn a_bytes(&self, tamano: usize) -> Vec<u8> {
        let mut b = vec![0; tamano];
        b[0] = self.hoja as u8;
        b[1..3].copy_from_slice(&(self.claves.len() as u16).to_be_bytes());
        pon_numero(&mut b[3..], if self.hoja { self.sigue } else { self.hijos[0] });
        for (i, sitio) in b[8..].chunks_mut(self.ancho()).take(self.claves.len()).enumerate() {
            pon_texto(sitio, &self.claves[i]);
            if self.hoja {
                pon_texto(&mut sitio[16..], &self.valores[i]);
            } else {
                pon_numero(&mut sitio[16..], self.hijos[i + 1]);
            }
        }
        b
    }

    fn de_bytes(numero: usize, b: &[u8]) -> Pagina {
        let mut n = Pagina { numero, hoja: b[0] == 1, ..Default::default() };
        if n.hoja {
            n.sigue = lee_numero(&b[3..]);
        } else {
            n.hijos.push(lee_numero(&b[3..]));
        }
        for sitio in b[8..].chunks(n.ancho()).take(u16::from_be_bytes([b[1], b[2]]) as usize) {
            n.claves.push(lee_texto(sitio));
            if n.hoja {
                n.valores.push(lee_texto(&sitio[16..]));
            } else {
                n.hijos.push(lee_numero(&sitio[16..]));
            }
        }
        n
    }
}
// @fin

// @parte cache
// Rc: una página la pueden tener a la vez la memoria y quien la está usando. RefCell: y cambiarla
type Compartida = Rc<RefCell<Pagina>>;

// El archivo, partido en páginas iguales, con las últimas usadas en memoria
struct Paginas {
    archivo: File,
    tamano: usize,
    caben: usize,
    leidas: usize,
    memoria: VecDeque<(usize, Compartida)>, // de la más olvidada a la más reciente
}

const MAL: &str = "no se puede usar el archivo";

impl Paginas {
    fn va_a(&mut self, numero: usize) {
        self.archivo.seek(SeekFrom::Start((numero * self.tamano) as u64)).expect(MAL);
    }

    fn lee(&mut self, numero: usize) -> Compartida {
        let n = match self.memoria.iter().find(|x| x.0 == numero) {
            Some(x) => x.1.clone(), // clonar un Rc no copia la página: es otra mano que la sujeta
            None => {
                let mut b = vec![0; self.tamano];
                self.va_a(numero);
                self.archivo.read_exact(&mut b).expect(MAL);
                self.leidas += 1;
                Rc::new(RefCell::new(Pagina::de_bytes(numero, &b)))
            }
        };
        self.recuerda(&n);
        n
    }

    // No escribe todavía: la marca como cambiada
    fn guarda(&mut self, n: &Compartida) {
        n.borrow_mut().sucio = true;
        self.recuerda(n);
    }

    fn recuerda(&mut self, n: &Compartida) {
        let numero = n.borrow().numero;
        self.memoria.retain(|x| x.0 != numero); // quitar y poner la deja la última
        self.memoria.push_back((numero, n.clone()));
        if self.memoria.len() > self.caben {
            let olvidada = self.memoria.pop_front().unwrap().1;
            self.escribe(&olvidada);
        }
    }

    fn escribe(&mut self, n: &Compartida) {
        let mut n = n.borrow_mut();
        if n.sucio {
            self.va_a(n.numero);
            self.archivo.write_all(&n.a_bytes(self.tamano)).expect(MAL);
            n.sucio = false;
        }
    }

    fn vacia(&mut self) {
        for (_, n) in std::mem::take(&mut self.memoria) {
            self.escribe(&n);
        }
    }
}
// @fin

// @parte arbol
// La primera posición con clave mayor o igual; con pasa, la primera mayor
fn posicion(claves: &[String], clave: &str, pasa: bool) -> usize {
    let (mut a, mut b) = (0, claves.len());
    while a < b {
        let m = (a + b) / 2;
        if claves[m].as_str() < clave || (pasa && claves[m] == clave) {
            a = m + 1;
        } else {
            b = m;
        }
    }
    a
}

// Árbol B+: los valores, solo en las hojas, y las hojas enlazadas
struct Disco {
    raiz: usize,
    cuantas: usize,
    usadas: usize, // la página 0 es la portada
    paginas: Paginas,
}

impl Disco {
    fn crea(nombre: &str, tamano: usize, caben: usize) -> Self {
        let archivo = OpenOptions::new().read(true).write(true).create(true).truncate(true).open(nombre).expect(MAL);
        let paginas = Paginas { archivo, tamano, caben, leidas: 0, memoria: VecDeque::new() };
        let mut disco = Disco { raiz: 0, cuantas: 0, usadas: 1, paginas };
        disco.raiz = disco.estrena(Pagina { hoja: true, ..Default::default() });
        disco
    }

    fn abre(nombre: &str, caben: usize) -> Self {
        let mut archivo = OpenOptions::new().read(true).write(true).open(nombre).expect(MAL);
        let mut b = [0; 20];
        archivo.read_exact(&mut b).expect(MAL);
        let paginas = Paginas { archivo, tamano: lee_numero(&b[4..]), caben, leidas: 0, memoria: VecDeque::new() };
        Disco { raiz: lee_numero(&b[8..]), cuantas: lee_numero(&b[12..]), usadas: lee_numero(&b[16..]), paginas }
    }

    // Guarda una página nueva y devuelve su número
    fn estrena(&mut self, n: Pagina) -> usize {
        let numero = self.usadas;
        self.usadas += 1;
        self.paginas.guarda(&Rc::new(RefCell::new(Pagina { numero, ..n })));
        numero
    }

    fn hoja(&mut self, clave: &str) -> Compartida {
        let mut numero = self.raiz;
        loop {
            let n = self.paginas.lee(numero);
            if n.borrow().hoja {
                return n;
            }
            let p = n.borrow();
            numero = p.hijos[posicion(&p.claves, clave, true)];
        }
    }

    // La hoja y el lugar de la clave, si está
    fn busca(&mut self, clave: &str) -> Option<(Compartida, usize)> {
        let n = self.hoja(clave);
        let i = posicion(&n.borrow().claves, clave, false);
        let esta = n.borrow().claves.get(i).is_some_and(|k| k == clave);
        esta.then_some((n, i))
    }

    // Si la página se parte, devuelve la clave que sube y la página nueva
    fn mete(&mut self, numero: usize, clave: &str, valor: &str) -> Option<(String, usize)> {
        let compartida = self.paginas.lee(numero);
        let mut n = compartida.borrow_mut();
        let i = posicion(&n.claves, clave, !n.hoja);
        if !n.hoja {
            let hijo = n.hijos[i];
            drop(n); // se suelta mientras se baja: la memoria podría tener que escribirla
            let (sube, nueva) = self.mete(hijo, clave, valor)?;
            n = compartida.borrow_mut();
            n.claves.insert(i, sube);
            n.hijos.insert(i + 1, nueva);
        } else if n.claves.get(i).is_some_and(|k| k == clave) {
            n.valores[i] = valor.to_string();
        } else {
            n.claves.insert(i, clave.to_string());
            n.valores.insert(i, valor.to_string());
            self.cuantas += 1;
        }
        let otra = (n.claves.len() > (self.paginas.tamano - 8) / n.ancho()).then(|| parte(&mut n, self.usadas));
        drop(n);
        let sale = otra.map(|(sube, otra)| (sube, self.estrena(otra)));
        self.paginas.guarda(&compartida);
        sale
    }

    fn altura(&mut self) -> usize {
        let (mut alto, mut n) = (1, self.paginas.lee(self.raiz));
        while !n.borrow().hoja {
            let hijo = n.borrow().hijos[0];
            n = self.paginas.lee(hijo);
            alto += 1;
        }
        alto
    }
}

// Deja la mitad en n y devuelve la clave que sube y la otra mitad, que será la página nueva
fn parte(n: &mut Pagina, nueva: usize) -> (String, Pagina) {
    let m = n.claves.len() / 2;
    let mut otra = Pagina { hoja: n.hoja, claves: n.claves.split_off(m), ..Default::default() };
    if n.hoja { // en las hojas, la que sube también se queda
        otra.valores = n.valores.split_off(m);
        otra.sigue = std::mem::replace(&mut n.sigue, nueva);
        return (otra.claves[0].clone(), otra);
    }
    otra.hijos = n.hijos.split_off(m + 1);
    (otra.claves.remove(0), otra)
}

impl Almacen for Disco {
    fn pon(&mut self, clave: &str, valor: &str) {
        if let Some((sube, nueva)) = self.mete(self.raiz, clave, valor) { // se partió la raíz: el árbol crece por arriba
            self.raiz = self.estrena(Pagina { claves: vec![sube], hijos: vec![self.raiz, nueva], ..Default::default() });
        }
    }

    fn dame(&mut self, clave: &str) -> Option<String> {
        self.busca(clave).map(|(n, i)| n.borrow().valores[i].clone())
    }

    // Se quita de su hoja. Las páginas no se juntan, aunque queden vacías
    fn borra(&mut self, clave: &str) -> bool {
        let Some((n, i)) = self.busca(clave) else { return false };
        n.borrow_mut().claves.remove(i);
        n.borrow_mut().valores.remove(i);
        self.cuantas -= 1;
        self.paginas.guarda(&n);
        true
    }

    fn cierra(&mut self) {
        self.paginas.vacia();
        let mut b = vec![0; self.paginas.tamano];
        b[..3].copy_from_slice(b"DA8");
        for (i, x) in [self.paginas.tamano, self.raiz, self.cuantas, self.usadas].into_iter().enumerate() {
            pon_numero(&mut b[4 + 4 * i..], x);
        }
        self.paginas.va_a(0);
        self.paginas.archivo.write_all(&b).expect(MAL); // el archivo se cierra solo cuando el Disco deja de existir
    }
    // @fin

    // @parte rango_disco
    // Se baja una vez y se sigue de hoja en hoja
    fn rango(&mut self, desde: &str, hasta: &str) -> Vec<Pareja> {
        let (mut sale, mut n) = (vec![], self.hoja(desde));
        loop {
            let sigue = n.borrow().sigue;
            for (clave, valor) in n.borrow().claves.iter().zip(&n.borrow().valores) {
                if clave.as_str() > hasta {
                    return sale;
                }
                if clave.as_str() >= desde {
                    sale.push((clave.clone(), valor.clone()));
                }
            }
            if sigue == 0 {
                return sale;
            }
            n = self.paginas.lee(sigue);
        }
    }
    // @fin

    fn datos(&mut self) -> String {
        let altura = self.altura();
        format!("{} claves, altura {altura}, {} paginas de {}", self.cuantas, self.usadas, self.paginas.tamano)
    }
    fn cuantas(&self) -> usize {
        self.cuantas
    }
    fn trabajo(&self) -> usize {
        self.paginas.leidas
    }
    fn cabe(&self, clave: &str, valor: &str) -> bool {
        clave.len() <= LARGO_CLAVE && valor.len() <= LARGO_VALOR
    }
}

// El azar es para los niveles de la skip list
fn crea(que: &str, archivo: &str, tamano: usize, caben: usize, azar: Azar) -> Box<dyn Almacen> {
    match que {
        "hash" => Box::new(Hash::nuevo()),
        "skip" => Box::new(Skip::nueva(azar)),
        _ => Box::new(Disco::crea(archivo, tamano, caben)),
    }
}

const TEMPORAL: &str = "temporal.db";
const LOS_TRES: [&str; 3] = ["hash", "skip", "disco"];

// @parte prueba_cache
// De cada 5 búsquedas, 4 son de unas pocas claves muy pedidas
fn prueba_cache(mut azar: Azar, n: usize) -> String {
    let (mut disco, claves) = (Disco::crea(TEMPORAL, 512, 64), azar.claves(n));
    for clave in &claves {
        disco.pon(clave, "v");
    }
    let mut una = || {
        let tope = if azar.hasta(5) > 0 { n / 50 } else { n };
        &claves[azar.hasta(tope)]
    };
    let pide: Vec<&String> = (0..2000).map(|_| una()).collect();
    let sale = [2, 8, 32, 128].map(|caben| {
        disco.paginas.vacia();
        (disco.paginas.caben, disco.paginas.leidas) = (caben, 0);
        for clave in &pide {
            disco.dame(clave);
        }
        format!("cache {caben}: {} leidas", disco.paginas.leidas)
    });
    drop(disco); // cierra el archivo para poder borrarlo
    remove_file(TEMPORAL).expect(MAL);
    sale.join("\n")
}
// @fin

// @parte compara
fn compara(mut azar: Azar, n: usize) -> String {
    let claves = azar.claves(n);
    let pide: Vec<&String> = (0..1000).map(|_| &claves[azar.hasta(n)]).collect();
    let orden: Vec<&String> = BTreeSet::from_iter(&claves).into_iter().collect(); // en orden y sin repetir
    let medio = orden.len() / 2;
    let sale = LOS_TRES.map(|nombre| {
        let mut almacen = crea(nombre, TEMPORAL, 4096, 8, azar);
        for clave in &claves {
            almacen.pon(clave, "v");
        }
        let antes = almacen.trabajo();
        for clave in &pide {
            almacen.dame(clave);
        }
        let despues = almacen.trabajo();
        almacen.rango(orden[medio], orden[medio + 99]);
        let que = if nombre == "disco" { "paginas" } else { "claves" };
        format!("{nombre}: 1000 busquedas {} {que}, rango {} {que}", despues - antes, almacen.trabajo() - despues)
    });
    remove_file(TEMPORAL).expect(MAL);
    sale.join("\n")
}
// @fin

// @parte azar
fn prueba_azar(mut azar: Azar, n: usize) -> String {
    for nombre in LOS_TRES {
        let (mut almacen, mut espejo) = (crea(nombre, TEMPORAL, 256, 3, azar), BTreeMap::new());
        for vez in 0..n {
            let (clave, que) = (azar.clave(150), azar.hasta(20));
            let bien = match que {
                0..11 => {
                    almacen.pon(&clave, &format!("v{vez}"));
                    espejo.insert(clave.clone(), format!("v{vez}"));
                    true
                }
                11..15 => almacen.borra(&clave) == espejo.remove(&clave).is_some(),
                15..18 => almacen.dame(&clave).as_ref() == espejo.get(&clave),
                18 => {
                    let hasta = azar.clave(150);
                    let quiero = espejo.iter().filter(|(k, _)| clave <= **k && **k <= hasta).map(|(k, v)| (k.clone(), v.clone()));
                    almacen.rango(&clave, &hasta) == quiero.collect::<Vec<_>>()
                }
                _ => {
                    if nombre == "disco" { // cerrar y volver a abrir no debe cambiar nada
                        almacen.cierra();
                        almacen = Box::new(Disco::abre(TEMPORAL, 3));
                    }
                    true
                }
            };
            if !bien || almacen.cuantas() != espejo.len() {
                return format!("falla {nombre} en la {vez}: {clave}");
            }
        }
    }
    remove_file(TEMPORAL).expect(MAL);
    "bien".to_string()
}
// @fin

// @parte mide
fn mide(mut azar: Azar, n: usize) -> String {
    let claves = azar.claves(n);
    let sale = LOS_TRES.map(|nombre| {
        let (mut almacen, t) = (crea(nombre, TEMPORAL, 4096, 64, azar), Instant::now());
        for clave in &claves {
            almacen.pon(clave, "v");
        }
        let guardar = t.elapsed().as_millis();
        let t = Instant::now();
        for clave in &claves {
            almacen.dame(clave);
        }
        format!("{nombre}: guardar {guardar} ms, buscar {} ms", t.elapsed().as_millis())
    });
    remove_file(TEMPORAL).expect(MAL);
    sale.join("\n")
}
// @fin

struct Estado {
    almacen: Box<dyn Almacen>,
}

impl Default for Estado {
    fn default() -> Self {
        Estado { almacen: Box::new(Hash::nuevo()) }
    }
}

impl Estado {
    fn haz(&mut self, orden: &str, a: &[&str]) -> String {
        match orden {
            "crea" => self.almacen = crea(a[0], a.get(1).unwrap_or(&""), num(a.get(2).unwrap_or(&"0")), 64, Azar(2026)),
            "abre" => self.almacen = Box::new(Disco::abre(a[0], 64)),
            "cierra" => self.almacen.cierra(),
            "pon" => {
                let valor = a[1..].join(" ");
                if !self.almacen.cabe(a[0], &valor) {
                    return "no cabe".to_string();
                }
                self.almacen.pon(a[0], &valor);
            }
            _ => return self.responde(orden, a),
        }
        String::new()
    }

    fn responde(&mut self, orden: &str, a: &[&str]) -> String {
        match orden {
            "dame" => self.almacen.dame(a[0]).unwrap_or("no esta".to_string()),
            "borra" => if self.almacen.borra(a[0]) { "si" } else { "no" }.to_string(),
            "rango" => {
                let sale: Vec<String> = self.almacen.rango(a[0], a[1]).iter().map(|(k, v)| format!("{k} {v}")).collect();
                if sale.is_empty() { "ninguna".to_string() } else { sale.join("\n") }
            }
            "datos" => self.almacen.datos(),
            "cache" => prueba_cache(Azar(num(a[0])), num(a[1])),
            "compara" => compara(Azar(num(a[0])), num(a[1])),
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
