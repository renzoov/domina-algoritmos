// @mostrar
fn mayor(coste: fn(u64) -> u64, limite: u64) -> u64 { // el n más grande que aún cabe
    let mut n = 0;
    while coste(n + 1) <= limite {
        n += 1;
    }
    n
}

fn factorial(n: u64) -> u64 {
    (1..=n).product()
}
// @fin

fn main() {
    let costes: [fn(u64) -> u64; 4] = [|n| n.pow(2), |n| n.pow(3), |n| 1 << n, factorial];
    for limite in [1_000_000_000, 1_000_000_000_000] {
        println!("{}", costes.map(|c| mayor(c, limite).to_string()).join(" "));
    }
}
