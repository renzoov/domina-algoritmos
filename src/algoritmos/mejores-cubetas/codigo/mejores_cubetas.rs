// @mostrar
use std::collections::HashMap;

fn mas_frecuentes(xs: &[i32], k: usize) -> Vec<i32> {
    let mut veces = HashMap::new();
    for &x in xs {
        *veces.entry(x).or_insert(0) += 1;
    }
    let mut cubetas = vec![vec![]; xs.len() + 1]; // cubetas[v]: los que salen v veces
    for (x, v) in veces {
        let v: usize = v;
        cubetas[v].push(x);
    }
    cubetas.into_iter().rev().flatten().take(k).collect() // de más veces a menos
}
// @fin

fn main() {
    println!("{}", mas_frecuentes(&[5, 3, 5, 9, 3, 5, 7], 2).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
