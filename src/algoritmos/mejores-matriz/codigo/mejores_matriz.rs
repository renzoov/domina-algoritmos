// @mostrar
fn cuantos(m: &[Vec<i32>], x: i32) -> usize { // cuántos hay menores o iguales que x
    let (mut filas, mut c, mut total) = (m.len(), 0, 0); // desde la esquina de abajo a la izquierda
    while filas > 0 && c < m.len() {
        if m[filas - 1][c] <= x {
            total += filas; // toda la columna, de ahí hacia arriba
            c += 1;
        } else {
            filas -= 1;
        }
    }
    total
}

fn k_esimo(m: &[Vec<i32>], k: usize) -> i32 {
    let n = m.len();
    let (mut desde, mut hasta) = (m[0][0], m[n - 1][n - 1]);
    while desde < hasta {
        let medio = desde + (hasta - desde) / 2; // hacia abajo también con negativos
        if cuantos(m, medio) >= k {
            hasta = medio;
        } else {
            desde = medio + 1;
        }
    }
    desde
}
// @fin

fn main() {
    println!("{}", k_esimo(&[vec![1, 5, 9], vec![10, 11, 13], vec![12, 13, 15]], 8));
}
