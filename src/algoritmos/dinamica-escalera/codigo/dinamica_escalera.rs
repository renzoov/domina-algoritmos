// @mostrar
fn escalera(n: usize, saltos: &[usize]) -> u64 {
    let mut maneras = vec![0; n + 1];
    maneras[0] = 1; // al suelo se llega de una manera
    for i in 1..=n {
        for &s in saltos {
            if s <= i {
                maneras[i] += maneras[i - s]; // el último salto fue de s
            }
        }
    }
    maneras[n]
}
// @fin

fn main() {
    let xs = [1, 2];
    let ys = [1, 2, 3];
    println!("{}", escalera(8, &xs));
    println!("{}", escalera(8, &ys));
}
