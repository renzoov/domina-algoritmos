// @mostrar
fn cambios(a: &str, b: &str) -> usize {
    let (a, b): (Vec<char>, Vec<char>) = (a.chars().collect(), b.chars().collect());
    let mut t = vec![vec![0; b.len() + 1]; a.len() + 1];
    for f in 0..=a.len() {
        for c in 0..=b.len() {
            t[f][c] = if f == 0 || c == 0 {
                f + c // los bordes: todo borrar o añadir
            } else if a[f - 1] == b[c - 1] {
                t[f - 1][c - 1] // iguales: gratis
            } else {
                1 + t[f - 1][c - 1].min(t[f - 1][c]).min(t[f][c - 1]) // cambiar, borrar o añadir
            };
        }
    }
    t[a.len()][b.len()]
}
// @fin

fn main() {
    println!("{}", cambios("CASA", "CALLE"));
    println!("{}", cambios("PATO", "GATOS"));
}
