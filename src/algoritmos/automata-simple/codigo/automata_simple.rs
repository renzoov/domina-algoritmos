// @mostrar
#[derive(Clone, Copy, PartialEq)]
enum Estado { Inicio, Signo, Numero }

fn sigue(e: Estado, c: char) -> Option<Estado> { // una letra, una flecha
    match (e, c) {
        (_, '0'..='9') => Some(Estado::Numero),
        (Estado::Inicio, '+' | '-') => Some(Estado::Signo),
        _ => None, // no hay flecha: rechazado
    }
}

fn acepta(texto: &str) -> bool {
    let fin = texto.chars().try_fold(Estado::Inicio, sigue);
    fin == Some(Estado::Numero) // ¿acaba en un estado final?
}
// @fin

fn main() {
    for t in ["-42", "4-2", "-"] {
        println!("{}", if acepta(t) { "si" } else { "no" });
    }
}
