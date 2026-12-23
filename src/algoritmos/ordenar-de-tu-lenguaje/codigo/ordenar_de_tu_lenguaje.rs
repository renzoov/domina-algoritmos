// @mostrar
fn en_orden(lista: &[i32]) -> Vec<i32> {
    let mut copia = lista.to_vec(); // sort cambia la lista
    copia.sort();
    copia
}
// @fin

fn texto(xs: &[i32]) -> String {
    xs.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" ")
}

fn main() {
    let lista = [5, 10, 1, 9];
    println!("{}", texto(&en_orden(&lista)));
    println!("{}", texto(&lista));
}
