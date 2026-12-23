// @mostrar
fn menos_cuentas(lados: &[usize]) -> usize {
    let n = lados.len() - 1; // la matriz i mide lados[i] × lados[i + 1]
    let mut d = vec![vec![0; n]; n]; // d[i][j]: multiplicar de la i a la j
    for largo in 2..=n {
        for i in 0..=n - largo {
            let j = i + largo - 1; // primero los tramos cortos
            d[i][j] = (i..j) // k: dónde va la última multiplicación
                .map(|k| d[i][k] + d[k + 1][j] + lados[i] * lados[k + 1] * lados[j + 1])
                .min()
                .unwrap();
        }
    }
    d[0][n - 1]
}
// @fin

fn main() {
    let ls = [10, 20, 5, 30, 6];
    println!("{}", menos_cuentas(&ls));
}
