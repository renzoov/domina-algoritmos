// @mostrar
use std::collections::HashMap;

#[derive(Default)]
struct Trie {
    hijos: HashMap<char, Trie>, // cada hijo es otro trie
    fin: bool,                  // ¿termina aquí una palabra?
}

impl Trie {
    fn nuevo() -> Self {
        Self::default()
    }

    fn insertar(&mut self, palabra: &str) {
        let mut n = self;
        for letra in palabra.chars() {
            n = n.hijos.entry(letra).or_default();
        }
        n.fin = true;
    }

    fn esta(&self, palabra: &str) -> bool {
        let mut n = self;
        for letra in palabra.chars() {
            match n.hijos.get(&letra) {
                Some(h) => n = h,
                None => return false, // no sigue ningún camino
            }
        }
        n.fin // ¿palabra o solo prefijo?
    }
}
// @fin

fn main() {
    let mut t = Trie::nuevo();
    t.insertar("casa");
    t.insertar("caso");
    t.insertar("sol");
    println!("{}", if t.esta("caso") { "si" } else { "no" });
    println!("{}", if t.esta("cas") { "si" } else { "no" });
    println!("{}", if t.esta("sola") { "si" } else { "no" });
}
