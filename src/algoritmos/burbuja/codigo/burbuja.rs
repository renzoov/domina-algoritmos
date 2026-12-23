// @mostrar
fn ordenar(lista: &mut [i32]) {
    for fin in (1..lista.len()).rev() {
        let mut cambios = false;
        for i in 0..fin {
            if lista[i] > lista[i + 1] {
                lista.swap(i, i + 1);
                cambios = true;
            }
        }
        if !cambios {
            return; // una pasada limpia: ya está
        }
    }
}
// @fin

fn main() {
    let mut lista: Vec<i32> = vec![5, 2, 4, 1, 3];
    ordenar(&mut lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
