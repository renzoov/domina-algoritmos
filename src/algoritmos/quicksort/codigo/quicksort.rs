// @mostrar
fn ordenar(lista: &[i32]) -> Vec<i32> {
    if lista.len() < 2 {
        return lista.to_vec();
    }
    let (pivote, resto) = lista.split_last().unwrap();
    let (menores, mayores): (Vec<i32>, Vec<i32>) = resto.iter().partition(|&x| x < pivote);
    [ordenar(&menores), vec![*pivote], ordenar(&mayores)].concat()
}
// @fin

fn main() {
    let lista: Vec<i32> = vec![6, 2, 8, 1, 7, 3, 4];
    let lista = ordenar(&lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
