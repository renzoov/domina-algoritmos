// @mostrar
fn ordenar(lista: &[i32]) -> Vec<i32> {
    if lista.len() < 2 {
        return lista.to_vec(); // uno solo ya está en orden
    }
    let (a, b) = lista.split_at(lista.len() / 2);
    mezclar(&ordenar(a), &ordenar(b))
}

fn mezclar(a: &[i32], b: &[i32]) -> Vec<i32> {
    let mut sale = Vec::with_capacity(a.len() + b.len());
    let (mut i, mut j) = (0, 0);
    while i < a.len() && j < b.len() {
        if a[i] <= b[j] {
            sale.push(a[i]);
            i += 1;
        } else {
            sale.push(b[j]);
            j += 1;
        }
    }
    sale.extend_from_slice(&a[i..]);
    sale.extend_from_slice(&b[j..]);
    sale
}
// @fin

fn main() {
    let lista: Vec<i32> = vec![6, 3, 8, 1, 7, 2, 5, 4];
    let lista = ordenar(&lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
