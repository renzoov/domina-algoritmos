// @mostrar
fn formas(a: &str, b: &str) -> u64 {
    let (a, b) = (a.as_bytes(), b.as_bytes());
    let mut t = vec![vec![0; b.len() + 1]; a.len() + 1]; // t[f][c]: c letras de b en f de a
    for fila in &mut t {
        fila[0] = 1; // el texto vacío: tachándolo todo
    }
    for f in 1..=a.len() {
        for c in 1..=b.len() {
            t[f][c] = t[f - 1][c]; // se tacha la última letra de a
            if a[f - 1] == b[c - 1] {
                t[f][c] += t[f - 1][c - 1]; // o se usa
            }
        }
    }
    t[a.len()][b.len()]
}
// @fin

fn main() {
    println!("{}", formas("casasa", "casa"));
}
