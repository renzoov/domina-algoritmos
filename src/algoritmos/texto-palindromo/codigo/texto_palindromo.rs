// @mostrar
fn es_palindromo(frase: &str) -> bool {
    let b = frase.as_bytes(); // con letras sin tilde, un byte cada una
    let (mut i, mut j) = (0, b.len().saturating_sub(1));
    while i < j {
        if !b[i].is_ascii_alphanumeric() {
            i += 1; // un espacio o un signo: se salta
        } else if !b[j].is_ascii_alphanumeric() {
            j -= 1;
        } else if !b[i].eq_ignore_ascii_case(&b[j]) {
            return false; // sin distinguir mayúsculas
        } else {
            i += 1; // iguales: los dos se acercan
            j -= 1;
        }
    }
    true
}
// @fin

fn main() {
    println!("{}", if es_palindromo("Anita, lava la tina") { "si" } else { "no" });
    println!("{}", if es_palindromo("Casa roja") { "si" } else { "no" });
}
