// @mostrar
fn distancias(red: &[Vec<(usize, u32)>], inicio: usize) -> Vec<u32> {
    let mut dist = vec![u32::MAX; red.len()];
    let mut cerrado = vec![false; red.len()];
    dist[inicio] = 0;
    // El más cercano sin cerrar, si queda alguno al que se llegue
    while let Some(nodo) = (0..red.len())
        .filter(|&x| !cerrado[x] && dist[x] < u32::MAX)
        .min_by_key(|&x| dist[x])
    {
        cerrado[nodo] = true; // su distancia ya es definitiva
        for &(v, peso) in &red[nodo] {
            dist[v] = dist[v].min(dist[nodo] + peso); // ¿mejora pasando por aquí?
        }
    }
    dist
}
// @fin

fn main() {
    let g = vec![vec![(1, 7), (2, 3)], vec![(0, 7), (2, 2), (3, 4)], vec![(0, 3), (1, 2), (3, 8), (4, 9)], vec![(1, 4), (2, 8), (4, 2), (5, 5)], vec![(2, 9), (3, 2), (5, 1)], vec![(3, 5), (4, 1)]];
    println!("{}", distancias(&g, 0).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
