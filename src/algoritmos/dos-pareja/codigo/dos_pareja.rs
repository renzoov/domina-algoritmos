// @mostrar
use std::cmp::Ordering;

fn pareja(xs: &[i32], meta: i32) -> Option<(usize, usize)> {
    let (mut i, mut j) = (0, xs.len().checked_sub(1)?);
    while i < j { // dos elementos distintos
        match (xs[i] + xs[j]).cmp(&meta) {
            Ordering::Equal => return Some((i, j)),
            Ordering::Less => i += 1, // falta: el pequeño no sirve con nadie
            Ordering::Greater => j -= 1, // sobra: el grande no sirve con nadie
        }
    }
    None
}
// @fin

fn main() {
    for meta in [10, 20] {
        match pareja(&[1, 3, 4, 6, 8, 11], meta) {
            Some((i, j)) => println!("{i} {j}"),
            None => println!("no"),
        }
    }
}
