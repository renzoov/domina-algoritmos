// @mostrar
fn buscar(lista: &[i32], buscado: i32) -> Option<usize> {
    for (i, &x) in lista.iter().enumerate() {
        if x == buscado {
            return Some(i);
        }
    }
    None
}
// @fin

fn main() {
    let numeros = [7, 3, 8, 9, 2, 5];
    for x in [9, 6] {
        match buscar(&numeros, x) {
            Some(i) => println!("{i}"),
            None => println!("-1"),
        }
    }
}
