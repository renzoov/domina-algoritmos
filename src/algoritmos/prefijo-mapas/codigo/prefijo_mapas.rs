// @mostrar
use std::collections::HashMap;

fn equilibrado(bits: &[i32]) -> usize {
    let mut primera = HashMap::from([(0, 0)]); // aquí se guarda cuántos se han leído
    let (mut balance, mut mejor) = (0, 0);
    for (i, b) in bits.iter().enumerate() {
        balance += 2 * b - 1; // uno suma, cero resta
        let antes = *primera.entry(balance).or_insert(i + 1); // solo la primera vez: así sale más largo
        mejor = mejor.max(i + 1 - antes);
    }
    mejor
}
// @fin

fn main() {
    println!("{}", equilibrado(&[1, 0, 1, 1, 1, 0, 0]));
}
