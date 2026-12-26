// @mostrar
fn lento(xs: &[i64]) -> i64 { // prueba todos los trozos: seguro que acierta
    let trozos = (0..xs.len()).flat_map(|i| (i + 1..=xs.len()).map(move |j| (i, j)));
    trozos.map(|(i, j)| xs[i..j].iter().sum()).max().unwrap()
}

fn rapido(xs: &[i64]) -> i64 { // el que quieres enviar
    let (mut mejor, mut actual) = (0, 0);
    for x in xs {
        actual = (actual + x).max(0);
        mejor = mejor.max(actual);
    }
    mejor
}

fn compara(mut s: i64) -> Option<(Vec<i64>, i64, i64)> {
    for n in 1..=6 { // primero, casos diminutos
        for _ in 0..100 {
            let xs: Vec<i64> = (0..n).map(|_| { s = s * 48271 % 2147483647; s % 7 - 3 }).collect();
            let (a, b) = (lento(&xs), rapido(&xs));
            if a != b {
                return Some((xs, a, b));
            }
        }
    }
    None
}
// @fin

fn main() {
    let (xs, a, b) = compara(2026).unwrap();
    println!("{xs:?} {a} {b}");
}
