// @mostrar
fn palindromo(s: &str) -> u32 {
    let s: Vec<char> = s.chars().collect();
    let n = s.len();
    let mut d = vec![vec![0; n]; n]; // d[i][j]: el mejor entre i y j
    for i in (0..n).rev() {
        d[i][i] = 1; // de abajo arriba: lo de dentro ya está
        for j in i + 1..n {
            d[i][j] = if s[i] == s[j] {
                d[i + 1][j - 1] + 2 // los dos extremos sirven
            } else {
                d[i + 1][j].max(d[i][j - 1]) // sobra uno
            };
        }
    }
    d[0][n - 1]
}
// @fin

fn main() {
    println!("{}", palindromo("CARACOL"));
}
