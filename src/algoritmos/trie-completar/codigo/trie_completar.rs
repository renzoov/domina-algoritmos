// @mostrar
use std::collections::BTreeMap;

#[derive(Default)]
struct Trie {
    hijos: BTreeMap<char, Trie>, // en orden alfabético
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

    fn completar(&self, prefijo: &str, limite: usize) -> Vec<String> {
        let (mut n, mut sale) = (self, vec![]);
        for letra in prefijo.chars() {
            // 1. bajar hasta el prefijo
            match n.hijos.get(&letra) {
                Some(h) => n = h,
                None => return sale,
            }
        }
        n.recorre(prefijo.to_string(), limite, &mut sale); // 2. recorrer lo que cuelga
        sale
    }

    fn recorre(&self, palabra: String, limite: usize, sale: &mut Vec<String>) {
        if sale.len() == limite {
            return;
        }
        if self.fin {
            sale.push(palabra.clone());
        }
        for (letra, h) in &self.hijos {
            h.recorre(format!("{palabra}{letra}"), limite, sale);
        }
    }
}
// @fin

fn main() {
    let mut t = Trie::nuevo(&["sol", "caso", "cama", "casa"]);
    println!("{}", t.completar("ca", 2).join(" "));
}
