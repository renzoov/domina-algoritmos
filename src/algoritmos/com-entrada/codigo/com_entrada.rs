// @mostrar
fn resuelve(texto: &str) -> String {
    // todo de golpe, sin mirar las líneas
    let mut datos = texto.split_ascii_whitespace().map(|x| x.parse::<i64>().unwrap());
    let mut sale = String::new();
    for _ in 0..datos.next().unwrap() {
        let n = datos.next().unwrap();
        let (mut menor, mut mayor) = (i64::MAX, i64::MIN);
        for _ in 0..n {
            let x = datos.next().unwrap();
            (menor, mayor) = (menor.min(x), mayor.max(x));
        }
        sale += &format!("{}\n", mayor - menor);
    }
    sale // se escribe una sola vez
}
// @fin

fn main() {
    // En el concurso: print!("{}", resuelve(&std::io::read_to_string(std::io::stdin()).unwrap()));
    print!("{}", resuelve("2\n3\n4 9 2\n5\n1 1 1 5 1\n"));
}
