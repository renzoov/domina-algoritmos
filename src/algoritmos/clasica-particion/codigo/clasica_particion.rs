// @mostrar
fn mitades(xs: &[usize]) -> bool {
    let total: usize = xs.iter().sum();
    if total % 2 == 1 {
        return false; // impar: imposible
    }
    let meta = total / 2;
    let mut se_puede = vec![false; meta + 1];
    se_puede[0] = true; // al principio, solo la suma 0
    for &x in xs {
        for s in (x..=meta).rev() {
            se_puede[s] |= se_puede[s - x]; // de derecha a izquierda
        }
    }
    se_puede[meta]
}
// @fin

fn main() {
    let xs = [7, 5, 4, 2];
    let ys = [7, 5, 4];
    println!("{}", if mitades(&xs) { "si" } else { "no" });
    println!("{}", if mitades(&ys) { "si" } else { "no" });
}
