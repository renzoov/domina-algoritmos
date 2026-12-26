// @mostrar
use std::collections::BTreeSet;

fn camaras(calles: &[(u32, u32)]) -> BTreeSet<u32> {
    let mut puestas = BTreeSet::new();
    for (a, b) in calles {
        if !puestas.contains(a) && !puestas.contains(b) { // calle sin vigilar
            puestas.extend([*a, *b]); // en las dos puntas
        }
    }
    puestas
}
// @fin

fn main() {
    let r = camaras(&[(0, 1), (0, 2), (0, 3), (3, 4), (3, 5), (5, 6)]);
    println!("{}", r.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
