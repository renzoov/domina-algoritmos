// @mostrar
fn claves(n: usize) -> Vec<String> {
    let mut halladas = vec![];
    probar(n, &mut String::new(), &mut halladas);
    halladas
}

fn probar(n: usize, clave: &mut String, halladas: &mut Vec<String>) {
    if clave.len() == n {
        halladas.push(clave.clone()); // completa: se apunta
        return;
    }
    for cifra in ['0', '1'] {
        if cifra == '1' && clave.ends_with('1') {
            continue; // no se permite
        }
        clave.push(cifra); // elegir
        probar(n, clave, halladas); // seguir
        clave.pop(); // deshacer
    }
}
// @fin

fn main() {
    println!("{}", claves(3).join(" "));
}
