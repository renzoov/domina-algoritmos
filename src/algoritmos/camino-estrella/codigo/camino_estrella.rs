// @mostrar
use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn pasos(mapa: &[&str]) -> i32 {
    let mapa: Vec<&[u8]> = mapa.iter().map(|f| f.as_bytes()).collect();
    let (filas, columnas) = (mapa.len(), mapa[0].len());
    let pista = |f: usize, c: usize| (filas - 1 - f + columnas - 1 - c) as i32; // sin muros
    let mut dados = vec![vec![i32::MAX; columnas]; filas]; // pasos hasta cada casilla
    dados[0][0] = 0;
    let mut monticulo = BinaryHeap::from([Reverse((pista(0, 0), 0, 0))]);
    while let Some(Reverse((total, f, c))) = monticulo.pop() {
        let d = dados[f][c];
        if (f, c) == (filas - 1, columnas - 1) {
            return d;
        }
        if total > d + pista(f, c) {
            continue; // pareja vieja
        }
        let (arriba, izquierda) = (f.wrapping_sub(1), c.wrapping_sub(1)); // -1 queda fuera
        for (x, y) in [(arriba, c), (f + 1, c), (f, izquierda), (f, c + 1)] {
            if x < filas && y < columnas && mapa[x][y] != b'#' && d + 1 < dados[x][y] {
                dados[x][y] = d + 1;
                monticulo.push(Reverse((d + 1 + pista(x, y), x, y)));
            }
        }
    }
    -1
}
// @fin

fn main() {
    let m = ["..#...", ".#..#.", "...#..", ".#.#..", "...#.."];
    println!("{}", pasos(&m));
}
