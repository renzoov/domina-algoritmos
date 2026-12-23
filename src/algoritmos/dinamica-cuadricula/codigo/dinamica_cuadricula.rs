// @mostrar
fn mas_barato(precio: &[Vec<usize>]) -> usize {
    let (alto, ancho) = (precio.len(), precio[0].len());
    let mut d = vec![vec![0; ancho]; alto]; // d[f][c]: lo mínimo para llegar ahí
    for f in 0..alto {
        for c in 0..ancho {
            let antes = match (f, c) {
                (0, 0) => 0,           // la salida
                (0, _) => d[f][c - 1], // solo desde la izquierda
                (_, 0) => d[f - 1][c], // solo desde arriba
                _ => d[f - 1][c].min(d[f][c - 1]),
            };
            d[f][c] = antes + precio[f][c];
        }
    }
    d[alto - 1][ancho - 1]
}
// @fin

fn main() {
    let t = vec![vec![1, 3, 1, 5], vec![2, 8, 1, 2], vec![4, 1, 6, 1]];
    println!("{}", mas_barato(&t));
}
