// @mostrar
fn area(figura: &[(i64, i64)]) -> f64 {
    let mut doble = 0;
    let mut a = figura[figura.len() - 1];
    for &b in figura {
        doble += a.0 * b.1 - a.1 * b.0; // el triángulo con el origen, con su signo
        a = b;
    }
    doble.abs() as f64 / 2.0
}
// @fin

fn main() {
    println!("{}", area(&[(0, 0), (5, 1), (3, 4), (1, 4)]));
}
