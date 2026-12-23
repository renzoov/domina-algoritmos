// @mostrar
fn corta(precios: &[usize]) -> Vec<usize> {
    let n = precios.len(); // precios[k]: lo que vale un trozo de k + 1 metros
    let (mut mejor, mut primero) = (vec![0; n + 1], vec![0; n + 1]);
    for largo in 1..=n {
        for t in 1..=largo {
            let valor = precios[t - 1] + mejor[largo - t];
            if valor > mejor[largo] {
                mejor[largo] = valor;
                primero[largo] = t; // se apunta el primer corte
            }
        }
    }
    let (mut salida, mut queda) = (vec![mejor[n]], n);
    while queda > 0 {
        salida.push(primero[queda]);
        queda -= primero[queda];
    }
    salida
}
// @fin

fn main() {
    let ps = [1, 5, 8, 9, 10, 17, 17, 20];
    println!("{}", corta(&ps).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
