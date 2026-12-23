// @mostrar
fn factores(mut n: u64) -> Vec<u64> {
    let mut primos = vec![];
    let mut p = 2;
    while p * p <= n {
        while n % p == 0 {
            primos.push(p); // n va bajando, y la raíz también
            n /= p;
        }
        p += 1;
    }
    if n > 1 {
        primos.push(n); // lo que queda es primo
    }
    primos
}
// @fin

fn main() {
    println!("{}", factores(360).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", factores(84).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
