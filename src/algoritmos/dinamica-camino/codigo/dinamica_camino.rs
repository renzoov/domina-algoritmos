// @mostrar
fn camino(precio: &[Vec<usize>]) -> String {
    let mut d = precio.to_vec(); // 1. la tabla, como siempre
    let (alto, ancho) = (d.len(), d[0].len());
    for f in 0..alto {
        for c in 0..ancho {
            if f + c > 0 {
                d[f][c] += arriba(&d, f, c).min(izquierda(&d, f, c));
            }
        }
    }
    let (mut f, mut c, mut pasos) = (alto - 1, ancho - 1, vec![]); // 2. desde el final, hacia atrás
    while f + c > 0 {
        if arriba(&d, f, c) <= izquierda(&d, f, c) {
            pasos.push('A'); // se vino de arriba
            f -= 1;
        } else {
            pasos.push('D'); // se vino de la izquierda
            c -= 1;
        }
    }
    pasos.iter().rev().collect()
}

fn arriba(d: &[Vec<usize>], f: usize, c: usize) -> usize {
    if f == 0 { usize::MAX } else { d[f - 1][c] }
}

fn izquierda(d: &[Vec<usize>], f: usize, c: usize) -> usize {
    if c == 0 { usize::MAX } else { d[f][c - 1] }
}
// @fin

fn main() {
    let t = vec![vec![1, 3, 1, 5], vec![2, 8, 1, 2], vec![4, 1, 6, 1]];
    println!("{}", camino(&t));
}
