use std::io::{self, BufRead};

// @mostrar
fn mayor(lista: &[i32]) -> i32 {
    let mut candidato = lista[0];
    for &numero in lista {
        if numero > candidato {
            candidato = numero;
        }
    }
    candidato
}
// @fin

// Cada línea de la entrada trae una lista
fn main() {
    for linea in io::stdin().lock().lines() {
        let lista: Vec<i32> = linea.unwrap().split_whitespace().map(|n| n.parse().unwrap()).collect();
        if !lista.is_empty() {
            println!("{}", mayor(&lista));
        }
    }
}
