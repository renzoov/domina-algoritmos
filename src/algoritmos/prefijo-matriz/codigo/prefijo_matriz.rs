// @mostrar
fn prefijos(m: &[Vec<i32>]) -> Vec<Vec<i32>> {
    let mut p = vec![vec![0; m[0].len() + 1]; m.len() + 1]; // una fila y una columna de ceros
    for f in 0..m.len() {
        for c in 0..m[0].len() {
            p[f + 1][c + 1] = m[f][c] + p[f][c + 1] + p[f + 1][c] - p[f][c];
        }
    }
    p
}

fn rectangulo(p: &[Vec<i32>], (f1, c1): (usize, usize), (f2, c2): (usize, usize)) -> i32 { // con los extremos dentro
    p[f2 + 1][c2 + 1] - p[f1][c2 + 1] - p[f2 + 1][c1] + p[f1][c1]
}
// @fin

fn main() {
    let p = prefijos(&[vec![3, 1, 4, 2], vec![1, 5, 9, 2], vec![6, 5, 3, 5]]);
    println!("{}", rectangulo(&p, (1, 1), (2, 2)));
}
