// @mostrar
fn caminos(cabe: &[Vec<usize>], inicio: usize, fin: usize) -> Vec<usize> {
    let mut resto = cabe.to_vec();
    let mut pasan = vec![];
    loop {
        let mut viene = vec![None; cabe.len()]; // BFS: de dónde se llegó a cada nodo
        viene[inicio] = Some(inicio);
        let mut cola = std::collections::VecDeque::from([inicio]);
        while let Some(nodo) = cola.pop_front() {
            for v in 0..cabe.len() {
                if resto[nodo][v] > 0 && viene[v].is_none() {
                    viene[v] = Some(nodo);
                    cola.push_back(v);
                }
            }
        }
        let (mut tramos, mut v) = (vec![], fin);
        while v != inicio {
            let Some(u) = viene[v] else { return pasan }; // ya no hay camino con hueco
            tramos.push((u, v));
            v = u;
        }
        let pasa = tramos.iter().map(|&(u, v)| resto[u][v]).min().unwrap(); // el más estrecho
        for (u, v) in tramos {
            resto[u][v] -= pasa;
            resto[v][u] += pasa; // se apunta la vuelta
        }
        pasan.push(pasa);
    }
}
// @fin

fn main() {
    let g = vec![vec![0, 9, 6, 0, 0, 0], vec![0, 0, 3, 5, 0, 0], vec![0, 0, 0, 0, 8, 0], vec![0, 0, 0, 0, 0, 7], vec![0, 0, 0, 2, 0, 7], vec![0, 0, 0, 0, 0, 0]];
    println!("{}", caminos(&g, 0, 5).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
