// @mostrar
fn menos_uno(xs: &[i64]) -> Vec<i64> {
    let mut sale = vec![1; xs.len()];
    let (mut antes, mut despues) = (1, 1);
    for i in 0..xs.len() {
        sale[i] = antes; // producto de los de su izquierda
        antes *= xs[i];
    }
    for i in (0..xs.len()).rev() {
        sale[i] *= despues; // por el de los de su derecha
        despues *= xs[i];
    }
    sale
}
// @fin

fn main() {
    println!("{}", menos_uno(&[2, 3, 4, 5]).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
