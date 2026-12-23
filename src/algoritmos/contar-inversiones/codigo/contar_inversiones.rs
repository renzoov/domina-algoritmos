// @mostrar
// Ordena la lista y devuelve cuántas inversiones tenía
fn contar(lista: &mut [i32]) -> usize {
    if lista.len() < 2 {
        return 0;
    }
    let medio = lista.len() / 2;
    let (mut a, mut b) = (lista[..medio].to_vec(), lista[medio..].to_vec());
    let mut total = contar(&mut a) + contar(&mut b);
    let (mut i, mut j) = (0, 0);
    for hueco in lista.iter_mut() {
        if j == b.len() || (i < a.len() && a[i] <= b[j]) {
            *hueco = a[i];
            i += 1;
        } else {
            *hueco = b[j];
            j += 1;
            total += a.len() - i; // adelanta a todos los que quedan en a
        }
    }
    total
}
// @fin

fn main() {
    println!("{}", contar(&mut [5, 2, 4, 1, 3]));
    println!("{}", contar(&mut [1, 2, 3]));
}
