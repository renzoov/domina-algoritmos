// @mostrar
fn busca(indice: &[(&str, u32, usize)], ciudad: &str, desde: u32, hasta: u32) -> (Vec<usize>, u32) {
    let i = indice.partition_point(|&(c, edad, _)| (c, edad) < (ciudad, desde)); // salta al primero que puede valer
    let (mut filas, mut miradas) = (vec![], 0);
    for &(c, edad, fila) in &indice[i..] {
        miradas += 1;
        if c != ciudad || edad > hasta {
            break; // todo lo demás ya queda fuera
        }
        filas.push(fila);
    }
    (filas, miradas)
}
// @fin

fn main() {
    let personas = [("Lima", 35), ("Quito", 28), ("Lima", 52), ("Bogota", 40), ("Lima", 30), ("Quito", 33), ("Lima", 19), ("Bogota", 25)];
    let mut indice: Vec<(&str, u32, usize)> = personas.iter().enumerate().map(|(fila, &(c, e))| (c, e, fila)).collect();
    indice.sort();
    let (filas, miradas) = busca(&indice, "Lima", 30, 40);
    println!("{}", filas.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{miradas}");
}
