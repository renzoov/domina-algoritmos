use std::io::{self, BufRead};

// @mostrar
fn mcd(mut a: u32, mut b: u32) -> u32 {
    while b != 0 {
        (a, b) = (b, a % b);
    }
    a
}
// @fin

// Cada línea de la entrada trae dos números
fn main() {
    for linea in io::stdin().lock().lines() {
        let numeros: Vec<u32> = linea.unwrap().split_whitespace().map(|n| n.parse().unwrap()).collect();
        if let [a, b] = numeros[..] {
            println!("{}", mcd(a, b));
        }
    }
}
