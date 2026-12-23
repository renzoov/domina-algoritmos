// @mostrar
fn unir(palabras: &[&str], separador: &str) -> String {
    let mut texto = String::new();
    for (i, palabra) in palabras.iter().enumerate() {
        if i > 0 {
            texto.push_str(separador);
        }
        texto.push_str(palabra);
    }
    texto
}
// @fin

fn main() {
    println!("{}", unir(&["sol", "mar", "luz"], "-"));
    println!("{}", unir(&["pan"], "-"));
    println!("{}", unir(&[], "-").len());
}
