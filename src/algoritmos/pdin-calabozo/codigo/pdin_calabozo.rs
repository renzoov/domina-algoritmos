// @mostrar
fn vida_minima(sala: &[Vec<i32>]) -> i32 {
    let (alto, ancho) = (sala.len(), sala[0].len());
    let mut d = vec![vec![i32::MAX; ancho + 1]; alto + 1]; // d[f][c]: la vida con la que hay que entrar ahí
    d[alto][ancho - 1] = 1; // tras la última sala basta con salir con 1
    for f in (0..alto).rev() { // desde el final hacia el principio
        for c in (0..ancho).rev() {
            let sale = d[f + 1][c].min(d[f][c + 1]);
            d[f][c] = (sale - sala[f][c]).max(1); // nunca se puede entrar con menos de 1
        }
    }
    d[0][0]
}
// @fin

fn main() {
    println!("{}", vida_minima(&[vec![-1, -4, 2], vec![-3, -2, 5], vec![4, -6, -1]]));
}
