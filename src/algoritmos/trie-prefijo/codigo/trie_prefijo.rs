// @mostrar
use std::collections::HashMap;

#[derive(Default)]
struct Trie {
    hijos: HashMap<char, Trie>,
    pasan: usize, // cuántas palabras pasan por aquí
}

impl Trie {
    fn nuevo() -> Self {
        Self::default()
    }

    fn insertar(&mut self, palabra: &str) {
        let mut n = self;
        n.pasan += 1;
        for letra in palabra.chars() {
            n = n.hijos.entry(letra).or_default();
            n.pasan += 1;
        }
    }

    fn cuantas(&self, prefijo: &str) -> usize {
        let mut n = self;
        for letra in prefijo.chars() {
            match n.hijos.get(&letra) {
                Some(h) => n = h,
                None => return 0,
            }
        }
        n.pasan // no hace falta mirar más abajo
    }
}
// @fin

fn main() {
    let mut t = Trie::nuevo();
    t.insertar("casa");
    t.insertar("caso");
    t.insertar("cama");
    t.insertar("sol");
    println!("{}", t.cuantas("ca"));
    println!("{}", t.cuantas("cas"));
    println!("{}", t.cuantas("mi"));
}
