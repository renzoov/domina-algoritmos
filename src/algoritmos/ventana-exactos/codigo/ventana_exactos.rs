// @mostrar
use std::collections::HashMap;

fn hasta(xs: &[i32], k: usize) -> usize { // tramos con k distintos o menos
    let (mut dentro, mut izq, mut total) = (HashMap::new(), 0, 0);
    for (der, x) in xs.iter().enumerate() {
        *dentro.entry(x).or_insert(0) += 1;
        while dentro.len() > k {
            let n = dentro.get_mut(&xs[izq]).unwrap();
            *n -= 1;
            if *n == 0 {
                dentro.remove(&xs[izq]); // sin esto, seguiría contando
            }
            izq += 1;
        }
        total += der + 1 - izq; // los que acaban aquí
    }
    total
}

fn justo(xs: &[i32], k: usize) -> usize {
    hasta(xs, k) - hasta(xs, k - 1) // exactamente k
}
// @fin

fn main() {
    println!("{}", justo(&[1, 1, 2, 3, 3], 2));
}
