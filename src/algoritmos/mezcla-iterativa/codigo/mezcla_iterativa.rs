// @mostrar
fn ordenar(lista: &[i32]) -> Vec<i32> {
    let n = lista.len();
    let (mut origen, mut destino) = (lista.to_vec(), vec![0; n]);
    let mut tam = 1;
    while tam < n {
        for desde in (0..n).step_by(2 * tam) {
            let (medio, fin) = ((desde + tam).min(n), (desde + 2 * tam).min(n));
            let (mut i, mut j) = (desde, medio);
            for k in desde..fin {
                if j == fin || (i < medio && origen[i] <= origen[j]) {
                    destino[k] = origen[i];
                    i += 1;
                } else {
                    destino[k] = origen[j];
                    j += 1;
                }
            }
        }
        std::mem::swap(&mut origen, &mut destino); // cambian de papel
        tam *= 2;
    }
    origen
}
// @fin

fn main() {
    let lista: Vec<i32> = vec![6, 3, 8, 1, 7];
    let lista = ordenar(&lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
