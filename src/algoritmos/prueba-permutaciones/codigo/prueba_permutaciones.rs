// @mostrar
fn ordenes(letras: &[&str]) -> Vec<String> {
    let mut hallados = vec![];
    probar(letras, &mut vec![false; letras.len()], &mut vec![], &mut hallados);
    hallados
}

fn probar(letras: &[&str], usada: &mut [bool], orden: &mut Vec<usize>, hallados: &mut Vec<String>) {
    if orden.len() == letras.len() {
        hallados.push(orden.iter().map(|&i| letras[i]).collect());
        return;
    }
    for i in 0..letras.len() {
        if usada[i] {
            continue; // ya está puesta
        }
        usada[i] = true; // elegir
        orden.push(i);
        probar(letras, usada, orden, hallados); // seguir
        orden.pop(); // deshacer las dos cosas
        usada[i] = false;
    }
}
// @fin

fn main() {
    let xs = ["A", "B", "C"];
    println!("{}", ordenes(&xs).join(" "));
}
