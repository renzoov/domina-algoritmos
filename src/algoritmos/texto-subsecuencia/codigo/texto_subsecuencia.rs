// @mostrar
fn es_subsecuencia(corta: &str, larga: &str) -> bool {
    let mut faltan = corta.chars().peekable(); // las letras de la corta que aún no están
    for c in larga.chars() {
        if faltan.peek() == Some(&c) {
            faltan.next(); // encontrada: a por la siguiente
        }
    }
    faltan.peek().is_none()
}
// @fin

fn main() {
    println!("{}", if es_subsecuencia("mulo", "murcielago") { "si" } else { "no" });
    println!("{}", if es_subsecuencia("lomo", "murcielago") { "si" } else { "no" });
}
