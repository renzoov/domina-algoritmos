// @mostrar
use std::{cmp::Reverse, collections::BinaryHeap};

fn mezclar(listas: &[Vec<i32>]) -> Vec<i32> {
    // BinaryHeap da el mayor: Reverse le da la vuelta
    let mut cabezas: BinaryHeap<_> = listas
        .iter()
        .enumerate()
        .filter_map(|(l, xs)| Some(Reverse((*xs.first()?, l, 0))))
        .collect();
    let mut sale = vec![];
    while let Some(Reverse((x, l, i))) = cabezas.pop() { // la menor de todas
        sale.push(x);
        if let Some(&y) = listas[l].get(i + 1) {
            cabezas.push(Reverse((y, l, i + 1))); // la sustituye la siguiente de su lista
        }
    }
    sale
}
// @fin

fn main() {
    let r = mezclar(&[vec![1, 4, 9], vec![2, 3, 8], vec![5, 6, 7]]);
    println!("{}", r.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
