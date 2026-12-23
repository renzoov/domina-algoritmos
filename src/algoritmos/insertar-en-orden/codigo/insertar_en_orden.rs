// @mostrar
fn donde(lista: &[i32], x: i32) -> usize {
    let (mut izq, mut der) = (0, lista.len()); // der no se incluye
    while izq < der {
        let medio = izq + (der - izq) / 2;
        if lista[medio] < x {
            izq = medio + 1;
        } else {
            der = medio;
        }
    }
    izq // el primero que no es menor que x
}

fn insertar(lista: &mut Vec<i32>, x: i32) {
    let i = donde(lista, x);
    lista.insert(i, x);
}
// @fin

fn main() {
    let mut lista = vec![2, 5, 8, 12];
    println!("{}", donde(&lista, 6));
    for x in [6, 20] {
        insertar(&mut lista, x);
    }
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
