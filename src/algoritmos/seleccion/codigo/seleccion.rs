// @mostrar
fn ordenar(lista: &mut [i32]) {
    let n = lista.len();
    for i in 0..n {
        let mut menor = i;
        for j in i + 1..n {
            if lista[j] < lista[menor] {
                menor = j; // se guarda la posición
            }
        }
        lista.swap(i, menor);
    }
}
// @fin

fn main() {
    let mut lista: Vec<i32> = vec![5, 2, 4, 1, 3];
    ordenar(&mut lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
