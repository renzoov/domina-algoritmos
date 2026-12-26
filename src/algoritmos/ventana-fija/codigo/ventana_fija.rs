// @mostrar
fn mejor_suma(xs: &[i32], k: usize) -> i32 {
    let mut suma: i32 = xs[..k].iter().sum(); // la primera ventana, entera
    let mut mejor = suma;
    for i in k..xs.len() {
        suma += xs[i] - xs[i - k]; // entra uno y sale otro
        mejor = mejor.max(suma);
    }
    mejor
}
// @fin

fn main() {
    println!("{}", mejor_suma(&[2, 1, 5, 1, 3, 2], 3));
}
