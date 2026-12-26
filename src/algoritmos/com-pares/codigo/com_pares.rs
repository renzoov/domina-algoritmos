// @mostrar
fn pares(numeros: impl Iterator<Item = usize>, k: usize) -> u64 {
    let mut vistos = vec![0u64; k]; // cuántos han pasado con cada resto
    let mut total = 0; // con u32 se desborda si hay más
    for x in numeros {
        let r = x % k;
        total += vistos[(k - r) % k]; // los que completan a x
        vistos[r] += 1;
    }
    total
}
// @fin

fn main() {
    println!("{}", pares([3, 1, 4, 1, 5, 9, 2, 6].into_iter(), 5));
    println!("{}", pares(1..=200000, 5));
}
