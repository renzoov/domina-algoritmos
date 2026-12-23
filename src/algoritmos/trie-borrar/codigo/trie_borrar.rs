// @mostrar
use std::collections::HashMap;

#[derive(Default)]
struct Trie {
    hijos: HashMap<char, Trie>,
    fin: bool,
}

impl Trie {
    fn nuevo(palabras: &[&str]) -> Self {
        let mut raiz = Self::default();
        for palabra in palabras {
            let mut n = &mut raiz;
            for letra in palabra.chars() {
                n = n.hijos.entry(letra).or_default();
            }
            n.fin = true;
        }
        raiz
    }

    fn borrar(&mut self, palabra: &str) {
        self.quita(palabra.chars());
    }

    // ¿ya no hace falta este nodo?
    fn quita(&mut self, mut resto: std::str::Chars) -> bool {
        match resto.next() {
            None => self.fin = false,
            Some(letra) => match self.hijos.get_mut(&letra) {
                None => return false, // la palabra no estaba
                Some(h) => {
                    if h.quita(resto) {
                        self.hijos.remove(&letra);
                    }
                }
            },
        }
        !self.fin && self.hijos.is_empty()
    }

    fn nodos(&self) -> usize {
        // sin contar la raíz
        self.hijos.values().map(|h| 1 + h.nodos()).sum()
    }
}
// @fin

fn main() {
    let mut t = Trie::nuevo(&["sol", "sola"]);
    println!("{}", t.nodos());
    t.borrar("sola");
    println!("{}", t.nodos());
    t.borrar("sol");
    println!("{}", t.nodos());
}
