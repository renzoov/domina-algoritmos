// @mostrar
fn mas_agua(paredes: &[usize]) -> usize {
    let (mut i, mut j, mut mejor) = (0, paredes.len().saturating_sub(1), 0);
    while i < j {
        let baja = paredes[i].min(paredes[j]); // el agua llega a la más baja
        mejor = mejor.max(baja * (j - i));
        if paredes[i] < paredes[j] { i += 1 } else { j -= 1 } // la baja ya no puede dar más
    }
    mejor
}
// @fin

fn main() {
    println!("{}", mas_agua(&[3, 7, 2, 5, 4, 6, 1]));
}
