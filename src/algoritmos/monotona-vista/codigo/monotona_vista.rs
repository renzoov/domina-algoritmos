// @mostrar
fn ven_el_mar(alturas: &[i32]) -> Vec<usize> {
    let mut pila: Vec<usize> = vec![]; // posiciones, de más alto a más bajo
    for (i, h) in alturas.iter().enumerate() {
        while pila.last().is_some_and(|&p| alturas[p] <= *h) {
            pila.pop(); // el nuevo le tapa la vista para siempre
        }
        pila.push(i);
    }
    pila
}
// @fin

fn main() {
    println!("{}", ven_el_mar(&[3, 5, 2, 4, 1]).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
