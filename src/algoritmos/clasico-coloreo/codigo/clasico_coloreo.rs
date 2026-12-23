// @mostrar
fn colorea(red: &[Vec<usize>], orden: &[usize]) -> Vec<u32> {
    let mut color = vec![0; red.len()]; // 0: todavía sin color
    for &x in orden {
        let mut k = 1;
        while red[x].iter().any(|&v| color[v] == k) {
            k += 1; // lo usa un vecino
        }
        color[x] = k; // el primero que esté libre
    }
    color
}
// @fin

fn main() {
    let g = vec![vec![1, 3], vec![0, 2, 3, 4], vec![1, 4], vec![0, 1, 4], vec![1, 2, 3]];
    let p = [0, 2, 3, 1, 4];
    let q = [1, 3, 4, 0, 2];
    println!("{}", colorea(&g, &p).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", colorea(&g, &q).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
