use std::io::{self, BufRead};

// @mostrar
fn factorial(n: u64) -> u64 {
    if n == 0 {
        return 1;
    }
    n * factorial(n - 1)
}
// @fin

// Cada línea de la entrada trae un número
fn main() {
    for linea in io::stdin().lock().lines() {
        if let Ok(n) = linea.unwrap().trim().parse() {
            println!("{}", factorial(n));
        }
    }
}
