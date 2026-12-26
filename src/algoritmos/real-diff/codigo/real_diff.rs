// @mostrar
fn diff(a: &[&str], b: &[&str]) -> Vec<String> {
    // largo[i][j]: cuántas líneas comunes hay, en orden, desde a[i] y b[j]
    let mut largo = vec![vec![0; b.len() + 1]; a.len() + 1];
    for i in (0..a.len()).rev() {
        for j in (0..b.len()).rev() {
            largo[i][j] = if a[i] == b[j] { 1 + largo[i + 1][j + 1] } else { largo[i + 1][j].max(largo[i][j + 1]) };
        }
    }
    let (mut i, mut j, mut sale) = (0, 0, vec![]);
    while i < a.len() || j < b.len() {
        if i < a.len() && j < b.len() && a[i] == b[j] {
            sale.push(format!("= {}", a[i]));
            i += 1;
            j += 1;
        } else if j == b.len() || i < a.len() && largo[i + 1][j] >= largo[i][j + 1] {
            sale.push(format!("- {}", a[i])); // quitarla no pierde nada común
            i += 1;
        } else {
            sale.push(format!("+ {}", b[j]));
            j += 1;
        }
    }
    sale
}
// @fin

fn main() {
    println!("{}", diff(&["pan", "leche", "huevos", "cafe"], &["pan", "huevos", "te", "cafe"]).join("\n"));
}
