use std::io::{self, BufRead};

// @mostrar
fn rotar(lista: &mut [i32], k: usize) {
    let n = lista.len();
    if n == 0 {
        return;
    }
    let k = k % n;
    if k == 0 {
        return;
    }
    invertir(lista, 0, n - 1);
    invertir(lista, 0, k - 1);
    invertir(lista, k, n - 1);
}

fn invertir(lista: &mut [i32], mut desde: usize, mut hasta: usize) {
    while desde < hasta {
        lista.swap(desde, hasta);
        desde += 1;
        hasta -= 1;
    }
}
// @fin

// Cada línea trae cuántos lugares se rota y, después, la lista
fn main() {
    for linea in io::stdin().lock().lines() {
        let numeros: Vec<i32> = linea.unwrap().split_whitespace().map(|n| n.parse().unwrap()).collect();
        let mut lista = numeros[1..].to_vec();
        rotar(&mut lista, numeros[0] as usize);
        println!("{}", lista.iter().map(|n| n.to_string()).collect::<Vec<_>>().join(" "));
    }
}
