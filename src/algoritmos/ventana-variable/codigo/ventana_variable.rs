// @mostrar
fn mas_largo(xs: &[u32], limite: u32) -> usize {
    let (mut izq, mut suma, mut mejor) = (0, 0, 0);
    for der in 0..xs.len() {
        suma += xs[der]; // entra uno por la derecha
        while suma > limite {
            suma -= xs[izq]; // mientras no valga, sale uno por la izquierda
            izq += 1;
        }
        mejor = mejor.max(der + 1 - izq); // aquí la ventana siempre vale
    }
    mejor
}
// @fin

fn main() {
    println!("{}", mas_largo(&[3, 1, 2, 1, 4, 1, 1], 7));
}
