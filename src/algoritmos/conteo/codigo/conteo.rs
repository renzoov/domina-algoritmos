// @mostrar
fn ordenar(lista: &[usize]) -> Vec<usize> {
    let mayor = *lista.iter().max().unwrap();
    let mut veces = vec![0; mayor + 1]; // una casilla por valor
    for &x in lista {
        veces[x] += 1;
    }
    let mut sale = Vec::with_capacity(lista.len());
    for (valor, &n) in veces.iter().enumerate() {
        for _ in 0..n {
            sale.push(valor);
        }
    }
    sale
}
// @fin

fn main() {
    let lista: Vec<usize> = vec![3, 0, 2, 3, 0, 5];
    let lista = ordenar(&lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
