// @mostrar
use std::collections::{HashMap, HashSet};

fn contar<'a>(palabras: &[&'a str]) -> HashMap<&'a str, u32> {
    let mut veces = HashMap::new();
    for p in palabras {
        *veces.entry(*p).or_insert(0) += 1;
    }
    veces
}

fn sin_repetir<'a>(palabras: &[&'a str]) -> Vec<&'a str> {
    let mut vistas = HashSet::new();
    let mut resultado = Vec::new();
    for p in palabras {
        if vistas.insert(*p) { // insert dice si era nueva
            resultado.push(*p);
        }
    }
    resultado
}
// @fin

fn main() {
    let palabras: Vec<&str> = "sol mar sol luz mar sol".split(' ').collect();
    println!("{}", contar(&palabras)["sol"]);
    println!("{}", sin_repetir(&palabras).join(" "));
}
