// @mostrar
fn es_primo(n: u64) -> bool {
    if n < 4 {
        return n > 1; // 2 y 3 sí; 0 y 1 no
    }
    if n % 2 == 0 {
        return false; // el único par primo es el 2
    }
    let mut d = 3;
    while d * d <= n {
        if n % d == 0 {
            return false; // hasta la raíz, solo impares
        }
        d += 2;
    }
    true
}
// @fin

fn main() {
    println!("{}", if es_primo(97) { "si" } else { "no" });
    println!("{}", if es_primo(91) { "si" } else { "no" });
    println!("{}", if es_primo(1) { "si" } else { "no" });
}
