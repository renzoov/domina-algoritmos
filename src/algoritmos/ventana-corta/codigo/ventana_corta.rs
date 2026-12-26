// @mostrar
fn mas_corto(xs: &[u32], meta: u32) -> usize {
    let (mut izq, mut suma, mut mejor) = (0, 0, usize::MAX); // aún no hay ninguno
    for der in 0..xs.len() {
        suma += xs[der];
        while suma >= meta { // mientras valga…
            mejor = mejor.min(der - izq + 1); // …se apunta…
            suma -= xs[izq]; // …y se intenta más corto
            izq += 1;
        }
    }
    if mejor == usize::MAX { 0 } else { mejor }
}
// @fin

fn main() {
    println!("{}", mas_corto(&[1, 4, 2, 5, 1, 3], 7));
    println!("{}", mas_corto(&[1, 4, 2, 5, 1, 3], 100));
}
