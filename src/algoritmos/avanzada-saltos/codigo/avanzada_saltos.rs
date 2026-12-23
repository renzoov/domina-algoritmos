// @mostrar
use std::collections::VecDeque;

fn saltos(premios: &[i32], k: usize) -> i32 {
    let mut d: Vec<i32> = vec![]; // d[i]: lo mejor al llegar a i
    let mut cola = VecDeque::new(); // posiciones, de mejor a peor
    for (i, premio) in premios.iter().enumerate() {
        if cola.front().is_some_and(|&j| j + k < i) {
            cola.pop_front(); // se quedó demasiado atrás
        }
        d.push(premio + cola.front().map_or(0, |&j: &usize| d[j]));
        while cola.back().is_some_and(|&j| d[j] <= d[i]) {
            cola.pop_back(); // nunca volverá a ganar
        }
        cola.push_back(i);
    }
    d[premios.len() - 1]
}
// @fin

fn main() {
    let xs = [2, -1, -4, 3, -2, -5, 4];
    println!("{}", saltos(&xs, 3));
}
