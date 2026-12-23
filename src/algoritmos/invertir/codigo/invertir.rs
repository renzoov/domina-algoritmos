use std::io::{self, BufRead};

// @mostrar
fn invertir(lista: &mut [i32]) {
    if lista.is_empty() {
        return;
    }
    let mut izquierda = 0;
    let mut derecha = lista.len() - 1;
    while izquierda < derecha {
        lista.swap(izquierda, derecha);
        izquierda += 1;
        derecha -= 1;
    }
}
// @fin

// Cada línea de la entrada trae una lista
fn main() {
    for linea in io::stdin().lock().lines() {
        let mut lista: Vec<i32> = linea.unwrap().split_whitespace().map(|n| n.parse().unwrap()).collect();
        if !lista.is_empty() {
            invertir(&mut lista);
            println!("{}", lista.iter().map(|n| n.to_string()).collect::<Vec<_>>().join(" "));
        }
    }
}
