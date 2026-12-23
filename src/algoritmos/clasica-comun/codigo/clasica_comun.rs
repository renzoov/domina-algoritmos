// @mostrar
fn comun(a: &str, b: &str) -> usize {
    let (a, b): (Vec<char>, Vec<char>) = (a.chars().collect(), b.chars().collect());
    let mut t = vec![vec![0; b.len() + 1]; a.len() + 1]; // t[f][c]: f letras de a, c de b
    for f in 1..=a.len() {
        for c in 1..=b.len() {
            t[f][c] = if a[f - 1] == b[c - 1] {
                t[f - 1][c - 1] + 1 // la misma letra: se aprovecha
            } else {
                t[f - 1][c].max(t[f][c - 1]) // se descarta una u otra
            };
        }
    }
    t[a.len()][b.len()]
}
// @fin

fn main() {
    println!("{}", comun("GASTO", "GATOS"));
}
