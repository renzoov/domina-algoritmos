// @mostrar
fn ordenar(lista: &mut [i32]) {
    let n = lista.len();
    let mut salto = n / 2;
    while salto > 0 {
        for i in salto..n {
            let valor = lista[i];
            let mut j = i;
            while j >= salto && lista[j - salto] > valor {
                lista[j] = lista[j - salto];
                j -= salto;
            }
            lista[j] = valor;
        }
        salto /= 2; // cada vez más corto, hasta 1
    }
}
// @fin

fn main() {
    let mut lista: Vec<i32> = vec![8, 5, 3, 7, 1, 6, 2, 4];
    ordenar(&mut lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
