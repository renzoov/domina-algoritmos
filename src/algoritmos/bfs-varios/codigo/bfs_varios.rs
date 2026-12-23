// @mostrar
use std::collections::VecDeque;

fn distancias(red: &[Vec<usize>], origenes: &[usize]) -> Vec<i32> {
    let mut dist = vec![-1; red.len()];
    let mut cola = VecDeque::new();
    for &o in origenes {
        dist[o] = 0; // todos a distancia 0 y a la cola
        cola.push_back(o);
    }
    while let Some(nodo) = cola.pop_front() {
        for &v in &red[nodo] {
            if dist[v] == -1 {
                dist[v] = dist[nodo] + 1;
                cola.push_back(v);
            }
        }
    }
    dist
}
// @fin

fn main() {
    let g = vec![vec![2, 4], vec![4, 6], vec![0, 3], vec![2, 4, 5], vec![0, 1, 3], vec![3], vec![1]];
    let o = [5, 6];
    println!("{}", distancias(&g, &o).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
