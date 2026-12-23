// @mostrar
use std::collections::VecDeque;

fn orden(red: &[Vec<usize>]) -> Vec<usize> {
    let mut faltan = vec![0; red.len()]; // flechas que le llegan a cada uno
    for &v in red.iter().flatten() {
        faltan[v] += 1;
    }
    let mut cola: VecDeque<usize> = (0..red.len()).filter(|&n| faltan[n] == 0).collect();
    let mut hechos = vec![];
    while let Some(nodo) = cola.pop_front() {
        hechos.push(nodo);
        for &v in &red[nodo] {
            faltan[v] -= 1; // una espera menos
            if faltan[v] == 0 {
                cola.push_back(v);
            }
        }
    }
    if hechos.len() == red.len() { hechos } else { vec![] } // vacío: hay un ciclo
}
// @fin

fn main() {
    let g = vec![vec![2], vec![2, 3], vec![4], vec![4], vec![5], vec![]];
    println!("{}", orden(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
