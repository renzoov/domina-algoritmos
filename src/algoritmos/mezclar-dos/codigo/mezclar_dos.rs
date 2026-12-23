// @mostrar
fn mezclar(a: &[i32], b: &[i32]) -> Vec<i32> {
    let mut sale = Vec::with_capacity(a.len() + b.len());
    let (mut i, mut j) = (0, 0);
    while i < a.len() && j < b.len() {
        if a[i] <= b[j] {
            sale.push(a[i]); // en un empate, primero el de a
            i += 1;
        } else {
            sale.push(b[j]);
            j += 1;
        }
    }
    sale.extend_from_slice(&a[i..]); // solo una de las dos tiene algo
    sale.extend_from_slice(&b[j..]);
    sale
}
// @fin

fn main() {
    let r = mezclar(&[2, 5, 8], &[1, 4, 6, 9]);
    let textos: Vec<String> = r.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
