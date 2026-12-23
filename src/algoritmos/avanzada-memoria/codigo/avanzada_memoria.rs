// @mostrar
fn mochila(cajas: &[Vec<usize>], caben: usize) -> usize {
    let mut d = vec![0; caben + 1]; // una sola fila
    for caja in cajas {
        let (kilos, valor) = (caja[0], caja[1]);
        for c in (kilos..=caben).rev() {
            d[c] = d[c].max(valor + d[c - kilos]); // de derecha a izquierda
        }
    }
    d[caben]
}

fn comun(a: &str, b: &str) -> usize {
    let b: Vec<char> = b.chars().collect();
    let mut arriba = vec![0; b.len() + 1]; // dos filas: la de arriba y la que se escribe
    for x in a.chars() {
        let mut fila = vec![0];
        for (c, &y) in b.iter().enumerate() {
            fila.push(if x == y { arriba[c] + 1 } else { fila[c].max(arriba[c + 1]) });
        }
        arriba = fila;
    }
    arriba[b.len()]
}
// @fin

fn main() {
    let cs = vec![vec![1, 1], vec![3, 4], vec![4, 5], vec![5, 7]];
    println!("{}", mochila(&cs, 7));
    println!("{}", comun("GASTO", "GATOS"));
}
