// @mostrar
use std::collections::{HashMap, VecDeque};

#[derive(Default)]
struct Nodo {
    hijos: HashMap<u8, usize>, // letra => número del nodo; la raíz es el 0
    atras: usize,
    acaban: Vec<String>,
}

fn sigue(ns: &[Nodo], mut n: usize, c: u8) -> usize {
    while n != 0 && !ns[n].hijos.contains_key(&c) {
        n = ns[n].atras; // no sigue: al final más largo que sirva
    }
    *ns[n].hijos.get(&c).unwrap_or(&0)
}

fn buscar(texto: &str, palabras: &[&str]) -> Vec<String> {
    let mut ns = vec![Nodo::default()];
    for p in palabras { // 1. un trie con todas
        let mut n = 0;
        for c in p.bytes() {
            let nuevo = ns.len();
            let h = *ns[n].hijos.entry(c).or_insert(nuevo);
            if h == nuevo {
                ns.push(Nodo::default());
            }
            n = h;
        }
        ns[n].acaban.push(p.to_string());
    }
    let mut cola: VecDeque<usize> = ns[0].hijos.values().copied().collect(); // 2. los enlaces, por niveles
    while let Some(n) = cola.pop_front() {
        for (c, h) in ns[n].hijos.clone() {
            let f = sigue(&ns, ns[n].atras, c);
            ns[h].atras = f;
            let suyas = ns[f].acaban.clone();
            ns[h].acaban.extend(suyas); // también acaban las de su enlace
            cola.push_back(h);
        }
    }
    let (mut n, mut sale) = (0, vec![]);
    for (i, c) in texto.bytes().enumerate() { // 3. una sola pasada por el texto
        n = sigue(&ns, n, c);
        for p in &ns[n].acaban {
            sale.push(format!("{p} en {}", i + 1 - p.len()));
        }
    }
    sale
}
// @fin

fn main() {
    println!("{}", buscar("celar", &["el", "la", "cela", "lar"]).join("\n"));
}
