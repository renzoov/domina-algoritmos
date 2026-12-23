// @mostrar
use std::collections::{HashSet, VecDeque};

fn jarras(ca: i32, cb: i32, meta: i32) -> i32 {
    let mut vistos = HashSet::from([(0, 0)]); // ca y cb: lo que cabe en cada una
    let mut cola = VecDeque::from([(0, 0, 0)]); // los litros, y los pasos dados
    while let Some((a, b, pasos)) = cola.pop_front() {
        if a == meta || b == meta {
            return pasos;
        }
        let (x, y) = (a.min(cb - b), b.min(ca - a)); // lo que se puede pasar
        for (p, q) in [(ca, b), (a, cb), (0, b), (a, 0), (a - x, b + x), (a + y, b - y)] {
            if vistos.insert((p, q)) {
                cola.push_back((p, q, pasos + 1)); // insert dice si era nuevo
            }
        }
    }
    -1
}
// @fin

fn main() {
    println!("{}", jarras(3, 5, 4));
    println!("{}", jarras(2, 4, 3));
}
