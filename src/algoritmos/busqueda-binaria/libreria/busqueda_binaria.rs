use std::io::{self, BufRead};

// @mostrar
fn buscar(lista: &[i32], objetivo: i32) -> i32 {
    match lista.binary_search(&objetivo) {
        Ok(i) => i as i32,
        Err(_) => -1,
    }
}
// @fin

// Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
fn main() {
    for linea in io::stdin().lock().lines() {
        let numeros: Vec<i32> = linea.unwrap().split_whitespace().map(|n| n.parse().unwrap()).collect();
        if let Some((objetivo, lista)) = numeros.split_first() {
            println!("{}", buscar(lista, *objetivo));
        }
    }
}
