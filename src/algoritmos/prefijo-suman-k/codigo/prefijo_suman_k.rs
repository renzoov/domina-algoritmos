// @mostrar
use std::collections::HashMap;

fn cuantos(xs: &[i32], k: i32) -> i32 {
    let mut vistos = HashMap::from([(0, 1)]); // antes de empezar, la suma es 0
    let (mut suma, mut total) = (0, 0);
    for x in xs {
        suma += x;
        total += vistos.get(&(suma - k)).unwrap_or(&0); // comienzos que dejan justo k
        *vistos.entry(suma).or_insert(0) += 1;
    }
    total
}
// @fin

fn main() {
    println!("{}", cuantos(&[2, 3, -1, 4, 1, -2], 4));
}
