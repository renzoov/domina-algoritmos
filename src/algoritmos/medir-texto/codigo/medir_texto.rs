fn main() {
    // @mostrar
    let texto = "año👍";
    let largo = texto.len(); // 8: cuenta bytes
    let puntos: Vec<u32> = texto.chars().map(|c| c as u32).collect();
    let datos = texto.as_bytes();
    // @fin
    let _ = largo;
    println!("{} {}", puntos.len(), datos.len());
    println!("{}", puntos.iter().map(|p| p.to_string()).collect::<Vec<_>>().join(" "));
}
