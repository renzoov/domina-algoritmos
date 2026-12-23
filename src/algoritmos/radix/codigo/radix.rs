// @mostrar
fn por_cifra(lista: &[usize], lugar: usize) -> Vec<usize> {
    let mut inicio = [0; 11];
    for x in lista {
        inicio[x / lugar % 10 + 1] += 1;
    }
    for c in 1..11 {
        inicio[c] += inicio[c - 1]; // dónde empieza cada cifra
    }
    let mut sale = vec![0; lista.len()];
    for &x in lista {
        let c = x / lugar % 10;
        sale[inicio[c]] = x;
        inicio[c] += 1;
    }
    sale
}

fn ordenar(lista: &[usize]) -> Vec<usize> {
    let mayor = *lista.iter().max().unwrap();
    let mut lista = lista.to_vec();
    let mut lugar = 1;
    while mayor >= lugar {
        lista = por_cifra(&lista, lugar);
        lugar *= 10; // unidades, decenas…
    }
    lista
}
// @fin

fn main() {
    let lista: Vec<usize> = vec![170, 45, 75, 90, 2, 24, 66];
    let lista = ordenar(&lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
