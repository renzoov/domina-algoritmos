use std::io::{self, BufRead};

// @mostrar
fn busqueda_binaria(lista: &[i32], objetivo: i32) -> i32 {
    let (mut izquierda, mut derecha) = (0, lista.len() as i32 - 1); // @paso inicio
    while izquierda <= derecha {
        let medio = izquierda + (derecha - izquierda) / 2; // @paso medio
        if lista[medio as usize] == objetivo { // @paso comparar
            return medio; // @paso encontrado
        }
        if lista[medio as usize] < objetivo {
            izquierda = medio + 1; // @paso subir
        } else {
            derecha = medio - 1; // @paso bajar
        }
    }
    -1 // @paso noesta
}
// @fin

// Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
fn main() {
    for linea in io::stdin().lock().lines() {
        let numeros: Vec<i32> = linea.unwrap().split_whitespace().map(|n| n.parse().unwrap()).collect();
        if let Some((objetivo, lista)) = numeros.split_first() {
            println!("{}", busqueda_binaria(lista, *objetivo));
        }
    }
}
