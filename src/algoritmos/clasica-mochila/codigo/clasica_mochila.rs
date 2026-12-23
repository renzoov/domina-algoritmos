// @mostrar
fn mochila(cajas: &[Vec<usize>], caben: usize) -> usize {
    let mut arriba = vec![0; caben + 1]; // sin cajas, todo vale 0
    for caja in cajas {
        let (kilos, valor) = (caja[0], caja[1]);
        let mut fila = arriba.clone(); // sin esta caja
        for c in kilos..=caben {
            fila[c] = fila[c].max(valor + arriba[c - kilos]); // con ella
        }
        arriba = fila; // la siguiente solo mira esta
    }
    arriba[caben]
}
// @fin

fn main() {
    let cs = vec![vec![1, 1], vec![3, 4], vec![4, 5], vec![5, 7]];
    println!("{}", mochila(&cs, 7));
}
