// @mostrar
fn buscar(texto: &str, patron: &str) -> Vec<usize> {
    let (t, p) = (texto.as_bytes(), patron.as_bytes());
    let mut donde = vec![];
    for i in 0..(t.len() + 1).saturating_sub(p.len()) { // cada comienzo posible
        let mut j = 0;
        while j < p.len() && t[i + j] == p[j] {
            j += 1; // otra letra que coincide
        }
        if j == p.len() {
            donde.push(i); // coincidieron todas
        }
    }
    donde
}
// @fin

fn main() {
    let d: Vec<String> = buscar("banana", "ana").iter().map(|i| i.to_string()).collect();
    println!("{}", d.join(" "));
}
