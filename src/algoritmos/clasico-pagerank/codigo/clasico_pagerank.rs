// @mostrar
fn importancia(enlaces: &[Vec<usize>]) -> Vec<u32> {
    let n = enlaces.len();
    let todas: Vec<usize> = (0..n).collect();
    let mut peso = vec![1.0 / n as f64; n]; // al empezar, todas igual
    for _ in 0..50 {
        let mut nuevo = vec![0.15 / n as f64; n]; // quien se cansa salta a cualquiera
        for (pagina, salidas) in enlaces.iter().enumerate() {
            let destinos = if salidas.is_empty() { &todas } else { salidas }; // sin enlaces: a cualquiera
            for &v in destinos {
                nuevo[v] += 0.85 * peso[pagina] / destinos.len() as f64;
            }
        }
        peso = nuevo;
    }
    peso.iter().map(|p| (100.0 * p).round() as u32).collect()
}
// @fin

fn main() {
    let g = vec![vec![1, 2], vec![2], vec![0], vec![2]];
    println!("{}", importancia(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
