// @mostrar
use std::collections::HashMap;

#[derive(Default)]
struct Nodo {
    hijos: HashMap<char, Nodo>,
    veces: usize, // cuántos sufijos pasan por aquí
}

fn trie_de_sufijos(t: &str) -> (Nodo, usize) {
    let (mut raiz, mut distintos) = (Nodo::default(), 0);
    for i in 0..t.len() { // cada sufijo, como una palabra
        let mut n = &mut raiz;
        for c in t[i..].chars() {
            n = n.hijos.entry(c).or_insert_with(|| {
                distintos += 1; // un trozo que no había salido
                Nodo::default()
            });
            n.veces += 1;
        }
    }
    (raiz, distintos)
}

fn cuantas_veces(raiz: &Nodo, patron: &str) -> usize {
    let mut n = raiz;
    for c in patron.chars() {
        match n.hijos.get(&c) {
            Some(h) => n = h,
            None => return 0,
        }
    }
    n.veces
}
// @fin

fn main() {
    let (raiz, distintos) = trie_de_sufijos("banana");
    println!("{}", cuantas_veces(&raiz, "ana"));
    println!("{}", cuantas_veces(&raiz, "nab"));
    println!("{distintos}");
}
