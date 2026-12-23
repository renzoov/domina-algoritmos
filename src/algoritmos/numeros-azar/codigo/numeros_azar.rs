// @mostrar
fn baraja(xs: &[i32], mut semilla: usize) -> Vec<i32> {
    let mut xs = xs.to_vec(); // en tu código: el paquete rand
    for i in (1..xs.len()).rev() {
        semilla = semilla * 48271 % 2147483647; // el siguiente número
        xs.swap(i, semilla % (i + 1)); // un puesto de 0 a i
    }
    xs
}
// @fin

fn main() {
    let xs = [1, 2, 3, 4, 5, 6];
    println!("{}", baraja(&xs, 2026).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
