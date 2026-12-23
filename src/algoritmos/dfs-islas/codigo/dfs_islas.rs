// @mostrar
fn islas(mapa: &[&str]) -> usize {
    let mut m: Vec<Vec<u8>> = mapa.iter().map(|f| f.bytes().collect()).collect();
    let mut cuantas = 0;
    for f in 0..m.len() {
        for c in 0..m[f].len() {
            if m[f][c] != b'#' {
                continue;
            }
            cuantas += 1; // tierra nueva: otra isla
            m[f][c] = b'.';
            let mut pila = vec![(f, c)];
            while let Some((f, c)) = pila.pop() {
                let (arriba, izquierda) = (f.wrapping_sub(1), c.wrapping_sub(1)); // -1 queda fuera
                for (x, y) in [(arriba, c), (f + 1, c), (f, izquierda), (f, c + 1)] {
                    if x < m.len() && y < m[x].len() && m[x][y] == b'#' {
                        m[x][y] = b'.';
                        pila.push((x, y));
                    }
                }
            }
        }
    }
    cuantas
}
// @fin

fn main() {
    let m = ["##..#", "#...#", "..#..", "##.##"];
    println!("{}", islas(&m));
}
