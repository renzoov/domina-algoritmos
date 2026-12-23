// @mostrar
fn ordenar(lista: &mut [i32]) {
    for i in 1..lista.len() {
        let valor = lista[i];
        let mut j = i;
        while j > 0 && lista[j - 1] > valor {
            lista[j] = lista[j - 1]; // el mayor se corre
            j -= 1;
        }
        lista[j] = valor;
    }
}
// @fin

fn main() {
    let mut lista: Vec<i32> = vec![5, 2, 4, 1, 3];
    ordenar(&mut lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
