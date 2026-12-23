// @mostrar
fn cambio(monedas: &[u32], mut falta: u32) -> Vec<u32> {
    let mut devueltas = vec![]; // monedas de mayor a menor
    for &m in monedas {
        while falta >= m {
            devueltas.push(m); // mientras quepa la más grande
            falta -= m;
        }
    }
    devueltas
}
// @fin

fn main() {
    let xs = [50, 20, 10, 5, 2, 1];
    let ys = [4, 3, 1];
    println!("{}", cambio(&xs, 88).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", cambio(&ys, 6).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
