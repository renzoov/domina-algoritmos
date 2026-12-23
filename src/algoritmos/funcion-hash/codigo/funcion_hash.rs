// @mostrar
fn casilla(texto: &str, casillas: u32) -> u32 {
    texto.chars().fold(0, |h, c| (h * 31 + c as u32) % casillas)
}
// @fin

fn main() {
    println!("{}", casilla("amor", 101));
    println!("{}", casilla("roma", 101));
}
