// @mostrar
fn condensa(red: &[Vec<usize>], grupo: &[usize]) -> Vec<String> {
    let mut flechas = vec![];
    for (a, vecinos) in red.iter().enumerate() {
        for &b in vecinos {
            let f = format!("{}-{}", grupo[a], grupo[b]);
            if grupo[a] != grupo[b] && !flechas.contains(&f) {
                flechas.push(f); // las de dentro sobran, y las repetidas también
            }
        }
    }
    flechas
}
// @fin

fn main() {
    let g = vec![vec![1], vec![2, 4], vec![0, 3], vec![4], vec![5], vec![3, 6], vec![7], vec![6]];
    let c = [0, 0, 0, 1, 1, 1, 2, 2];
    println!("{}", condensa(&g, &c).join(" "));
}
