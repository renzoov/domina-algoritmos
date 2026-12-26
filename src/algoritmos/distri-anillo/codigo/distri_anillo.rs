// @mostrar
use std::collections::BTreeMap;

fn mezcla(texto: &str) -> u64 { // un hash de 31 bits, bien revuelto
    let mut h = 2026;
    for letra in texto.bytes() {
        h = (h * 48271 + letra as u64) % 2147483647;
    }
    for _ in 0..3 {
        h = (h ^ (h >> 15)) * 48271 % 2147483647;
    }
    h
}

#[derive(Default)]
struct Anillo {
    puntos: BTreeMap<u64, char>, // de sitio a servidor, en orden
}

impl Anillo {
    fn llega(&mut self, servidor: char, copias: u32) {
        for i in 0..copias { // cada servidor, en muchos sitios
            self.puntos.insert(mezcla(&format!("{servidor}#{i}")), servidor);
        }
    }

    fn de_quien(&self, clave: &str) -> char { // el primer punto siguiendo el círculo
        let sigue = self.puntos.range(mezcla(clave)..).next();
        *sigue.or(self.puntos.first_key_value()).unwrap().1
    }
}
// @fin

fn main() {
    let claves: Vec<String> = (0..1000).map(|i| format!("clave{i}")).collect();
    let mut anillo = Anillo::default();
    for s in "ABCD".chars() {
        anillo.llega(s, 100);
    }
    let antes: Vec<char> = claves.iter().map(|c| anillo.de_quien(c)).collect();
    anillo.llega('E', 100);
    let con_resto = claves.iter().filter(|c| mezcla(c) % 4 != mezcla(c) % 5).count();
    let con_anillo = claves.iter().zip(antes).filter(|(c, a)| anillo.de_quien(c) != *a).count();
    println!("{con_resto} {con_anillo}");
}
