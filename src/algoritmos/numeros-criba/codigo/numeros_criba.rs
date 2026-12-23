// @mostrar
fn criba(n: usize) -> Vec<usize> {
    let mut tachado = vec![false; n + 1];
    let mut primos = vec![];
    for p in 2..=n {
        if tachado[p] {
            continue;
        }
        primos.push(p);
        for m in (p * p..=n).step_by(p) {
            tachado[m] = true; // lo de antes ya está tachado
        }
    }
    primos
}
// @fin

fn main() {
    println!("{}", criba(50).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
