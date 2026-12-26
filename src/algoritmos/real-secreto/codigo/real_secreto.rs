// @mostrar
fn potencia(mut base: u64, mut exp: u64, p: u64) -> u64 { // base^exp, y el resto entre p
    let mut sale = 1;
    while exp > 0 {
        if exp % 2 == 1 {
            sale = sale * base % p;
        }
        base = base * base % p;
        exp /= 2;
    }
    sale
}
// @fin

fn main() {
    let (p, g) = (23, 5); // públicos: los conoce todo el mundo
    let (secreto_ana, secreto_luis) = (6, 15); // no salen nunca de casa
    let (envia_ana, envia_luis) = (potencia(g, secreto_ana, p), potencia(g, secreto_luis, p)); // esto sí se ve pasar
    println!("{envia_ana} {envia_luis}");
    println!("{} {}", potencia(envia_luis, secreto_ana, p), potencia(envia_ana, secreto_luis, p));
}
