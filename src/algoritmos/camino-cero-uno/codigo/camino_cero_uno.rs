// @mostrar
use std::collections::VecDeque;

fn romper(mapa: &[&str]) -> u32 {
    let mapa: Vec<&[u8]> = mapa.iter().map(|f| f.as_bytes()).collect();
    let (filas, columnas) = (mapa.len(), mapa[0].len());
    let mut rotos = vec![vec![u32::MAX; columnas]; filas];
    rotos[0][0] = 0;
    let mut cola = VecDeque::from([(0usize, 0usize)]); // se puede meter por los dos lados
    while let Some((f, c)) = cola.pop_front() {
        let (arriba, izquierda) = (f.wrapping_sub(1), c.wrapping_sub(1)); // -1 queda fuera
        for (x, y) in [(arriba, c), (f + 1, c), (f, izquierda), (f, c + 1)] {
            if x >= filas || y >= columnas {
                continue;
            }
            let muro = mapa[x][y] == b'#';
            let nuevo = rotos[f][c] + muro as u32;
            if nuevo < rotos[x][y] {
                rotos[x][y] = nuevo;
                if muro {
                    cola.push_back((x, y)); // cuesta 1: al final
                } else {
                    cola.push_front((x, y)); // gratis: delante de todos
                }
            }
        }
    }
    rotos[filas - 1][columnas - 1]
}
// @fin

fn main() {
    let m = ["..#..#", "#.#.#.", "####..", "..#.##", "#...#."];
    println!("{}", romper(&m));
}
