// @mostrar
fn particion(lista: &mut [i32]) -> usize {
    let ultimo = lista.len() - 1;
    let pivote = lista[ultimo];
    let mut i = 0; // aquí irá el próximo menor
    for j in 0..ultimo {
        if lista[j] < pivote {
            lista.swap(i, j);
            i += 1;
        }
    }
    lista.swap(i, ultimo);
    i // el sitio del pivote
}

fn ordenar(lista: &mut [i32]) {
    if lista.len() < 2 {
        return;
    }
    let p = particion(lista);
    ordenar(&mut lista[..p]); // un trozo del mismo arreglo, sin copiar
    ordenar(&mut lista[p + 1..]);
}
// @fin

fn main() {
    let mut lista: Vec<i32> = vec![6, 2, 8, 1, 7, 3, 4];
    ordenar(&mut lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
