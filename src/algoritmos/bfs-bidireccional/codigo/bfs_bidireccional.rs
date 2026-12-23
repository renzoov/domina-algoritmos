// @mostrar
use std::collections::HashMap;
use std::mem::swap;

fn pasos(red: &[Vec<usize>], a: usize, b: usize) -> i32 {
    if a == b {
        return 0;
    }
    let mut dist = HashMap::from([(a, 0)]); // lo visto desde cada lado
    let mut otra = HashMap::from([(b, 0)]);
    let (mut capa, mut capa_otra) = (vec![a], vec![b]);
    while !capa.is_empty() && !capa_otra.is_empty() {
        if capa.len() > capa_otra.len() {
            swap(&mut dist, &mut otra); // avanza siempre la más pequeña
            swap(&mut capa, &mut capa_otra);
        }
        let mut nueva = vec![];
        for &nodo in &capa {
            let d = dist[&nodo] + 1;
            for &v in &red[nodo] {
                if let Some(resto) = otra.get(&v) {
                    return d + resto; // las dos ondas se tocan
                }
                if !dist.contains_key(&v) {
                    dist.insert(v, d);
                    nueva.push(v);
                }
            }
        }
        capa = nueva;
    }
    -1
}
// @fin

fn main() {
    let g = vec![vec![2, 4], vec![4, 6], vec![0, 3], vec![2, 4, 5], vec![0, 1, 3], vec![3], vec![1]];
    println!("{}", pasos(&g, 5, 6));
    println!("{}", pasos(&g, 0, 5));
}
