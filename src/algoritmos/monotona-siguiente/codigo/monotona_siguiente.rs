// @mostrar
fn siguiente_mayor(xs: &[i32]) -> Vec<i32> {
    let mut sale = vec![-1; xs.len()]; // -1: no hay ninguno
    let mut esperan: Vec<usize> = vec![]; // posiciones que aún no lo han encontrado
    for (i, &x) in xs.iter().enumerate() {
        while let Some(p) = esperan.pop_if(|p| xs[*p] < x) {
            sale[p] = x; // x es la respuesta que esperaba
        }
        esperan.push(i);
    }
    sale
}
// @fin

fn main() {
    println!("{}", siguiente_mayor(&[2, 1, 5, 3, 4]).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
