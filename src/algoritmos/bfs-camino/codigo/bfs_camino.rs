// @mostrar
use std::collections::VecDeque;

fn camino(red: &[Vec<usize>], a: usize, b: usize) -> Vec<usize> {
    let mut padre = vec![None; red.len()]; // quién descubrió a cada uno
    padre[a] = Some(a);
    let mut cola = VecDeque::from([a]);
    while let Some(nodo) = cola.pop_front() {
        for &v in &red[nodo] {
            if padre[v].is_none() {
                padre[v] = Some(nodo);
                cola.push_back(v);
            }
        }
    }
    let mut pasos = vec![b];
    let mut x = b;
    while x != a {
        match padre[x] {
            Some(p) => x = p, // del final al principio
            None => return vec![], // no se puede llegar
        }
        pasos.push(x);
    }
    pasos.reverse();
    pasos
}
// @fin

fn main() {
    let g = vec![vec![2, 4], vec![4, 6], vec![0, 3], vec![2, 4, 5], vec![0, 1, 3], vec![3], vec![1]];
    println!("{}", camino(&g, 0, 5).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", camino(&g, 5, 6).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
