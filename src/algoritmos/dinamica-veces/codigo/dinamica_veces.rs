// @mostrar
fn veces(n: usize) -> Vec<u32> {
    let mut cuenta = vec![0; n + 1];
    fib(n, &mut cuenta);
    cuenta
}

fn fib(k: usize, cuenta: &mut [u32]) -> usize {
    cuenta[k] += 1; // fib tal como se define, sin memoria
    if k < 2 { k } else { fib(k - 1, cuenta) + fib(k - 2, cuenta) }
}
// @fin

fn main() {
    println!("{}", veces(6).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
