// @mostrar
fn potencia(mut base: u64, mut n: u64, m: u64) -> u64 {
    let mut r = 1;
    base %= m;
    while n > 0 {
        if n & 1 == 1 {
            r = r * base % m; // este bit de n hace falta
        }
        base = base * base % m; // la siguiente: al cuadrado
        n >>= 1;
    }
    r
}
// @fin

fn main() {
    println!("{}", potencia(7, 13, 11));
    println!("{}", potencia(2, 1000000, 1000000007));
}
