// @mostrar
fn un_cambio(a: &str, b: &str) -> bool {
    if a.len() > b.len() {
        return un_cambio(b, a); // a es la corta, o miden igual
    }
    if b.len() - a.len() > 1 {
        return false;
    }
    let (a, b) = (a.as_bytes(), b.as_bytes());
    for i in 0..a.len() {
        if a[i] != b[i] {
            if a.len() == b.len() {
                return a[i + 1..] == b[i + 1..]; // se cambia la letra
            }
            return a[i..] == b[i + 1..]; // sobra una en la larga
        }
    }
    true // iguales, o sobra la última
}
// @fin

fn main() {
    for (a, b) in [("casa", "caza"), ("sol", "sola"), ("gato", "pata"), ("luz", "luz")] {
        println!("{}", if un_cambio(a, b) { "si" } else { "no" });
    }
}
