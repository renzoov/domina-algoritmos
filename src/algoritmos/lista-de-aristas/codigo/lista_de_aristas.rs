// @mostrar
fn grados(n: usize, aristas: &[(usize, usize)]) -> Vec<u32> {
    let mut g = vec![0; n];
    for &(a, b) in aristas {
        g[a] += 1; // cada arista cuenta para sus dos extremos
        g[b] += 1;
    }
    g
}
// @fin

fn main() {
    let a = vec![(0, 1), (0, 2), (1, 2), (1, 3), (3, 4)];
    println!("{}", grados(5, &a).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
