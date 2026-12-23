use std::io::{self, BufRead};

// @mostrar
fn insertar(lista: &mut [i32], cantidad: usize, posicion: usize, valor: i32) {
    for i in (posicion + 1..=cantidad).rev() {
        lista[i] = lista[i - 1];
    }
    lista[posicion] = valor;
}

fn borrar(lista: &mut [i32], cantidad: usize, posicion: usize) {
    for i in posicion..cantidad - 1 {
        lista[i] = lista[i + 1];
    }
}
// @fin

// Cada línea trae «insertar posición valor lista» o «borrar posición lista»
fn main() {
    for linea in io::stdin().lock().lines() {
        let linea = linea.unwrap();
        let campos: Vec<&str> = linea.split_whitespace().collect();
        let numeros: Vec<i32> = campos[1..].iter().map(|n| n.parse().unwrap()).collect();
        let posicion = numeros[0] as usize;
        let mut lista;
        if campos[0] == "insertar" {
            lista = numeros[2..].to_vec();
            let cantidad = lista.len();
            lista.push(0);
            insertar(&mut lista, cantidad, posicion, numeros[1]);
        } else {
            lista = numeros[1..].to_vec();
            let cantidad = lista.len();
            borrar(&mut lista, cantidad, posicion);
            lista.pop();
        }
        println!("{}", lista.iter().map(|n| n.to_string()).collect::<Vec<_>>().join(" "));
    }
}
