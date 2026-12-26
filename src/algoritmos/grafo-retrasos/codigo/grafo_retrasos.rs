// @mostrar
fn llega_a_todos(n: usize, cables: &[(usize, usize, u64)], origen: usize) -> Option<u64> {
    const NUNCA: u64 = u64::MAX / 2;
    let mut tiempo = vec![NUNCA; n];
    tiempo[origen] = 0;
    let mut faltan: Vec<usize> = (0..n).collect();
    while let Some(i) = (0..faltan.len()).min_by_key(|&i| tiempo[faltan[i]]) {
        let u = faltan.swap_remove(i); // el que antes lo recibe
        for &(a, b, tarda) in cables {
            if a == u {
                tiempo[b] = tiempo[b].min(tiempo[u] + tarda);
            }
        }
    }
    tiempo.into_iter().max().filter(|&peor| peor < NUNCA) // None: a alguno no le llega
}
// @fin

fn main() {
    println!("{}", llega_a_todos(4, &[(0, 1, 1), (0, 2, 4), (1, 2, 2), (1, 3, 6), (2, 3, 1)], 0).unwrap());
}
