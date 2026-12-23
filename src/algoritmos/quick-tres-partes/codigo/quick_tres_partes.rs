// @mostrar
fn ordenar(lista: &mut [i32]) {
    if lista.len() < 2 {
        return;
    }
    let pivote = lista[lista.len() / 2];
    let (mut a, mut i, mut b) = (0, 0, lista.len()); // b no se incluye
    while i < b {
        if lista[i] < pivote {
            lista.swap(a, i);
            a += 1;
            i += 1;
        } else if lista[i] > pivote {
            b -= 1; // i no avanza: falta mirarlo
            lista.swap(b, i);
        } else {
            i += 1;
        }
    }
    ordenar(&mut lista[..a]);
    ordenar(&mut lista[b..]); // los iguales no se tocan
}
// @fin

fn main() {
    let mut lista: Vec<i32> = vec![4, 1, 4, 7, 4, 2, 6];
    ordenar(&mut lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
