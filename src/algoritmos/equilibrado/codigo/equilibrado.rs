// @mostrar
fn equilibrado(texto: &str) -> bool {
    let mut pila = Vec::new();
    for c in texto.chars() {
        let abre = match c {
            '(' | '[' | '{' => {
                pila.push(c);
                continue;
            }
            ')' => '(',
            ']' => '[',
            '}' => '{',
            _ => continue, // las letras no cuentan
        };
        if pila.pop() != Some(abre) {
            return false;
        }
    }
    pila.is_empty()
}
// @fin

fn main() {
    for texto in ["{[()]}", "([)]", "(()", "f(a[0])"] {
        println!("{}", if equilibrado(texto) { "si" } else { "no" });
    }
}
