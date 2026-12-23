// @mostrar
use std::collections::VecDeque;

fn pasos(mapa: &[&str]) -> i32 {
    let mapa: Vec<&[u8]> = mapa.iter().map(|f| f.as_bytes()).collect();
    let (filas, columnas) = (mapa.len(), mapa[0].len());
    let mut dist = vec![vec![-1; columnas]; filas]; // -1: sin visitar
    dist[0][0] = 0;
    let mut cola = VecDeque::from([(0, 0)]);
    while let Some((f, c)) = cola.pop_front() {
        // Restar 1 a un 0 sin signo daría error: wrapping_sub lo vuelve enorme, y queda fuera
        let arriba = (f as usize).wrapping_sub(1);
        let izquierda = (c as usize).wrapping_sub(1);
        for (x, y) in [(arriba, c), (f + 1, c), (f, izquierda), (f, c + 1)] {
            if x < filas && y < columnas && mapa[x][y] != b'#' && dist[x][y] == -1 {
                dist[x][y] = dist[f][c] + 1;
                cola.push_back((x, y));
            }
        }
    }
    dist[filas - 1][columnas - 1]
}
// @fin

fn main() {
    let m = ["..#...", ".#..#.", "...#..", ".#.#..", "...#.."];
    println!("{}", pasos(&m));
}
