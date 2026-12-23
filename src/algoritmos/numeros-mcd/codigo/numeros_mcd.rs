// @mostrar
fn mcd(mut a: u64, mut b: u64) -> u64 {
    while b != 0 {
        (a, b) = (b, a % b); // el divisor y el resto
    }
    a
}

fn mcm(a: u64, b: u64) -> u64 {
    a / mcd(a, b) * b // dividir antes, para que no crezca
}
// @fin

fn main() {
    println!("{}", mcd(48, 18));
    println!("{}", mcm(48, 18));
}
