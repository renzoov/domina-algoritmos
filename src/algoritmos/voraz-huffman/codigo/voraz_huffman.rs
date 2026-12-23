// @mostrar
use std::{cmp::Reverse, collections::BinaryHeap};

fn huffman(veces: &[u32]) -> Vec<String> {
    let mut codigos = vec![String::new(); veces.len()];
    let letras = veces.iter().enumerate(); // cada letra, un grupo
    let mut grupos: BinaryHeap<_> = letras.map(|(i, &n)| Reverse((n, vec![i]))).collect();
    while let Some(Reverse((n1, mut izq))) = grupos.pop() {
        let Some(Reverse((n2, der))) = grupos.pop() else { break }; // los dos más pequeños
        for &i in &izq {
            codigos[i].insert(0, '0');
        }
        for &i in &der {
            codigos[i].insert(0, '1');
        }
        izq.extend(der);
        grupos.push(Reverse((n1 + n2, izq)));
    }
    codigos
}
// @fin

fn main() {
    let xs = [45, 13, 12, 16, 9, 5];
    println!("{}", huffman(&xs).join(" "));
}
