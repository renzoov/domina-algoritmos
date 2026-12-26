// @mostrar
fn muestra(flujo: impl Iterator<Item = u32>, k: usize) -> Vec<u32> {
    let mut elegidos = vec![];
    let mut semilla = 2026usize;
    for (vistos, x) in flujo.enumerate() { // vistos: los que han pasado antes que x
        if vistos < k {
            elegidos.push(x); // los primeros k entran
            continue;
        }
        semilla = semilla * 48271 % 2147483647;
        let j = semilla % (vistos + 1); // un puesto entre todos los vistos
        if j < k {
            elegidos[j] = x; // le ha tocado un sitio
        }
    }
    elegidos
}
// @fin

fn main() {
    println!("{}", muestra(1..=100, 3).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
