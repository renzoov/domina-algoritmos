// @mostrar
// La posición de la mediana entre el primero, el medio y el último
fn elegir(lista: &[i32]) -> usize {
    let mut tres = [0, lista.len() / 2, lista.len() - 1];
    tres.sort_by_key(|&i| lista[i]);
    tres[1]
}
// @fin

fn main() {
    println!("{}", elegir(&[9, 2, 5, 7, 4]));
    println!("{}", elegir(&[1, 2, 3, 4, 5]));
}
