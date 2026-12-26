// @mostrar
fn seguidos(xs: &[i32]) -> i32 {
    let mut mejor = 0;
    for x in xs { // cada número puede ser el comienzo
        let mut largo = 1;
        while xs.contains(&(x + largo)) { // ¡esto recorre la lista entera!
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
