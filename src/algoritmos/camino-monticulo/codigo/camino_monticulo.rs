// @mostrar
use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn camino(red: &[Vec<(usize, u32)>], a: usize, b: usize) -> Vec<usize> {
    let mut dist = vec![u32::MAX; red.len()];
    let mut padre = vec![a; red.len()];
    dist[a] = 0;
    let mut monticulo = BinaryHeap::from([Reverse((0, a))]); // Reverse: saca el menor
    while let Some(Reverse((d, nodo))) = monticulo.pop() {
        if d > dist[nodo] {
            continue; // pareja vieja: ya había algo mejor
        }
        if nodo == b {
            break; // al salir, su distancia es definitiva
        }
        for &(v, peso) in &red[nodo] {
            if d + peso < dist[v] {
                dist[v] = d + peso;
                padre[v] = nodo;
                monticulo.push(Reverse((dist[v], v)));
            }
        }
    }
    if dist[b] == u32::MAX {
        return vec![];
    }
    let mut pasos = vec![b];
    let mut x = b;
    while x != a {
        x = padre[x];
        pasos.push(x);
    }
    pasos.reverse();
    pasos
}
// @fin

fn main() {
    let g = vec![vec![(1, 7), (2, 3)], vec![(0, 7), (2, 2), (3, 4)], vec![(0, 3), (1, 2), (3, 8), (4, 9)], vec![(1, 4), (2, 8), (4, 2), (5, 5)], vec![(2, 9), (3, 2), (5, 1)], vec![(3, 5), (4, 1)]];
    println!("{}", camino(&g, 0, 5).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
