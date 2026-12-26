// @mostrar
use std::{cmp::Reverse, collections::HashMap};

fn por_frecuencia(texto: &str) -> String {
    let mut veces: HashMap<char, usize> = HashMap::new();
    for c in texto.chars() {
        *veces.entry(c).or_insert(0) += 1; // la primera vez, desde 0
    }
    let mut pares: Vec<_> = veces.into_iter().collect();
    pares.sort_by_key(|&(c, n)| (Reverse(n), c)); // más veces primero; si empatan, por letra
    let piezas: Vec<String> = pares.iter().map(|(c, n)| format!("{c}{n}")).collect();
    piezas.join(" ")
}
// @fin

fn main() {
    println!("{}", por_frecuencia("banana"));
}
