// @mostrar
use std::collections::HashSet;

fn seguidos(xs: &[i32]) -> i32 {
    let hay: HashSet<i32> = xs.iter().copied().collect(); // mirar si está: O(1)
    let mut mejor = 0;
    for &x in &hay {
        if hay.contains(&(x - 1)) {
            continue; // no es un comienzo: ya se contará desde antes
        }
        let mut largo = 1;
        while hay.contains(&(x + largo)) {
            largo += 1;
        }
        mejor = mejor.max(largo);
    }
    mejor
}
// @fin

fn main() {
    println!("{}", seguidos(&[8, 3, 20, 5, 4, 6]));
}
