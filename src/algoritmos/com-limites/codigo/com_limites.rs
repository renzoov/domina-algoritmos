// @mostrar
fn cabe(n: f64, limite: f64) -> &'static str {
    let (mut f, mut i) = (1.0, 2.0);
    while i <= n && f <= limite { // factorial, parando en cuanto se pasa
        f *= i;
        i += 1.0;
    }
    if f <= limite { "n!" }
    else if n.exp2() <= limite { "2^n" }
    else if n * n * n <= limite { "n^3" }
    else if n * n <= limite { "n^2" }
    else if n * n.log2() <= limite { "n log n" }
    else if n <= limite { "n" }
    else { "log n" }
}
// @fin

fn main() {
    for n in [10, 20, 300, 5000, 100000, 10000000, 1000000000] {
        println!("{n} {}", cabe(n as f64, 1e8));
    }
}
