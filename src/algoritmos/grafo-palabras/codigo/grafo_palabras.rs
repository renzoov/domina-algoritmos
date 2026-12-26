// @mostrar
use std::collections::{HashMap, HashSet, VecDeque};

fn moldes(p: &str) -> Vec<String> { // masa → *asa, m*sa, ma*a, mas*
    (0..p.len()).map(|i| format!("{}*{}", &p[..i], &p[i + 1..])).collect()
}

fn escalera(desde: &str, hasta: &str, palabras: &[&str]) -> usize {
    let mut grupos: HashMap<String, Vec<&str>> = HashMap::new();
    for p in palabras {
        for m in moldes(p) {
            grupos.entry(m).or_default().push(p);
        }
    }
    let (mut cola, mut vistas) = (VecDeque::from([(desde, 1)]), HashSet::from([desde]));
    while let Some((p, n)) = cola.pop_front() {
        if p == hasta {
            return n;
        }
        for m in moldes(p) {
            for otra in grupos.remove(&m).unwrap_or_default() { // cada molde se usa una sola vez
                if vistas.insert(otra) {
                    cola.push_back((otra, n + 1));
                }
            }
        }
    }
    0
}
// @fin

fn main() {
    println!("{}", escalera("masa", "peso", &["casa", "cosa", "mesa", "pesa", "coso", "peso"]));
}
