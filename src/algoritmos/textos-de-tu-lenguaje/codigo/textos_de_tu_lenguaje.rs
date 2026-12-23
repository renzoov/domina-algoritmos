fn main() {
    // @mostrar
    let texto = "sol,mar,luz";
    let largo = texto.len();                       // 11 bytes
    let tramo = &texto[4..7];                      // mar
    let donde = texto.find("mar");                 // Some(4); None si no está
    let grande = texto.to_uppercase();             // SOL,MAR,LUZ
    let nuevo = texto.replace("mar", "rio");       // sol,rio,luz
    let mut partes: Vec<&str> = texto.split(',').collect();
    partes.reverse();
    let unido = partes.join("-");                  // luz-mar-sol
    // @fin
    println!("{largo}\n{tramo}\n{}\n{grande}\n{nuevo}\n{unido}", donde.unwrap());
}
