// @mostrar
fn es_potencia(x: u64) -> bool {
    x > 0 && x & (x - 1) == 0 // un solo 1; ya hecho: x.is_power_of_two()
}

fn siguiente(x: u64) -> u64 {
    let mut p = 1; // la menor potencia de dos que llega a x
    while p < x {
        p <<= 1; // el doble; ya hecho: x.next_power_of_two()
    }
    p
}
// @fin

fn main() {
    println!("{}", if es_potencia(64) { "si" } else { "no" });
    println!("{}", if es_potencia(40) { "si" } else { "no" });
    println!("{}", siguiente(40));
}
