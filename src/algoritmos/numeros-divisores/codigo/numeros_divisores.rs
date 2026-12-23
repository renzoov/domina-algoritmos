// @mostrar
fn divisores(n: u64) -> Vec<u64> {
    let (mut pequenos, mut grandes) = (vec![], vec![]);
    let mut d = 1;
    while d * d <= n {
        if n % d == 0 {
            pequenos.push(d); // hasta la raíz
            if d * d != n {
                grandes.push(n / d); // la raíz, una sola vez
            }
        }
        d += 1;
    }
    pequenos.extend(grandes.iter().rev());
    pequenos
}
// @fin

fn main() {
    println!("{}", divisores(36).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
