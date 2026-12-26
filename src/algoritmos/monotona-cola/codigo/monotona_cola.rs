// @mostrar
use std::collections::VecDeque;

fn maximos(xs: &[i32], k: usize) -> Vec<i32> {
    let (mut cola, mut sale) = (VecDeque::new(), vec![]); // posiciones, de mayor a menor valor
    for (i, &x) in xs.iter().enumerate() {
        while cola.back().is_some_and(|&p: &usize| xs[p] <= x) {
            cola.pop_back(); // nunca más será el mayor
        }
        cola.push_back(i);
        if cola[0] + k == i {
            cola.pop_front(); // el mayor ha salido de la ventana
        }
        if i + 1 >= k {
            sale.push(xs[cola[0]]); // el mayor está siempre delante
        }
    }
    sale
}
// @fin

fn main() {
    println!("{}", maximos(&[4, 2, 1, 5, 3, 2, 1], 3).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
