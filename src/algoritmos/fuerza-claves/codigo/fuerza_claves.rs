// @mostrar
fn claves(letras: &[&str], largo: u32) -> Vec<String> {
    let mut todas = vec![];
    for n in 0..letras.len().pow(largo) {
        let (mut clave, mut resto) = (String::new(), n); // una opción por número
        for _ in 0..largo {
            clave.insert_str(0, letras[resto % letras.len()]); // la última cifra
            resto /= letras.len(); // y se quita
        }
        todas.push(clave);
    }
    todas
}
// @fin

fn main() {
    let xs = ["a", "b", "c"];
    println!("{}", claves(&xs, 2).join(" "));
}
