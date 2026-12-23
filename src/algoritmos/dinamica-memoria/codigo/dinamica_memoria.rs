// @mostrar
fn fib(n: usize) -> u64 {
    calcula(n, &mut vec![None; n + 1])
}

fn calcula(k: usize, apuntado: &mut [Option<u64>]) -> u64 {
    if k < 2 {
        return k as u64;
    }
    if let Some(r) = apuntado[k] {
        return r; // ya estaba: se lee
    }
    let r = calcula(k - 1, apuntado) + calcula(k - 2, apuntado); // la primera vez
    apuntado[k] = Some(r);
    r
}
// @fin

fn main() {
    println!("{}", fib(6));
    println!("{}", fib(50));
}
