// @mostrar
use std::cmp::Ordering;

type Punto = (i64, i64);

fn giro(a: Punto, b: Punto, c: Punto) -> &'static str {
    let cruz = (b.0 - a.0) * (c.1 - a.1) - (b.1 - a.1) * (c.0 - a.0);
    match cruz.cmp(&0) {
        Ordering::Greater => "izquierda",
        Ordering::Less => "derecha",
        Ordering::Equal => "recto",
    }
}
// @fin

fn main() {
    println!("{} {} {}", giro((0, 0), (4, 1), (5, 4)), giro((0, 0), (4, 1), (6, 0)), giro((0, 0), (2, 1), (6, 3)));
}
