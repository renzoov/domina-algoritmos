// @mostrar
use std::collections::{BTreeSet, HashSet};

fn flechas(e: usize, c: char) -> &'static [usize] {
    match (e, c) {
        (0, 'a') => &[0, 1], // con la a, del 0 salen dos
        (0, 'b') => &[0],
        (1, 'b') => &[2],
        _ => &[],
    }
}

fn avanza(s: &BTreeSet<usize>, c: char) -> BTreeSet<usize> { // todos los sitios donde se puede estar
    s.iter().flat_map(|&e| flechas(e, c)).copied().collect()
}

fn acepta(texto: &str) -> bool {
    let fin = texto.chars().fold(BTreeSet::from([0]), |s, c| avanza(&s, c));
    fin.contains(&2) // basta con que uno acepte
}

fn determinista() -> usize { // cada conjunto distinto será un estado
    let inicio = BTreeSet::from([0]);
    let (mut vistos, mut por_ver) = (HashSet::from([inicio.clone()]), vec![inicio]);
    while let Some(s) = por_ver.pop() {
        for c in ['a', 'b'] {
            let t = avanza(&s, c);
            if vistos.insert(t.clone()) {
                por_ver.push(t);
            }
        }
    }
    vistos.len()
}
// @fin

fn main() {
    println!("{}", if acepta("aab") { "si" } else { "no" });
    println!("{}", if acepta("aba") { "si" } else { "no" });
    println!("{}", determinista());
}
