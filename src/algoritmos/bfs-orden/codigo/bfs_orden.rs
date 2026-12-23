// @mostrar
use std::collections::VecDeque;

fn bfs(red: &[Vec<usize>], inicio: usize) -> Vec<usize> {
    let mut vistos = vec![false; red.len()];
    let mut cola = VecDeque::from([inicio]);
    let mut orden = vec![];
    vistos[inicio] = true;
    while let Some(nodo) = cola.pop_front() {
        orden.push(nodo); // el que más lleva esperando
        for &v in &red[nodo] {
            if !vistos[v] {
                vistos[v] = true; // se marca al entrar, no al salir
                cola.push_back(v);
            }
        }
    }
    orden
}
// @fin

fn main() {
    let g = vec![vec![2, 4], vec![4, 6], vec![0, 3], vec![2, 4, 5], vec![0, 1, 3], vec![3], vec![1]];
    println!("{}", bfs(&g, 0).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
