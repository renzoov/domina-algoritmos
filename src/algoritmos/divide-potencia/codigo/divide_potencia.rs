// @mostrar
fn potencia(base: u64, n: u32) -> u64 {
    if n == 0 {
        return 1;
    }
    let mitad = potencia(base, n / 2); // una sola llamada
    let cuadrado = mitad * mitad;
    if n % 2 == 1 { cuadrado * base } else { cuadrado } // impar: falta una
}
// @fin

fn main() {
    println!("{}", potencia(3, 13));
    println!("{}", potencia(2, 20));
}
