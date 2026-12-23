// @mostrar
fn resta(a: i64, b: i64, m: i64) -> i64 {
    (a - b).rem_euclid(m) // como %, pero nunca sale negativo
}

fn inverso(a: i64, m: i64) -> i64 {
    let (mut r, mut r2) = (m, a % m); // los restos de Euclides
    let (mut t, mut t2) = (0, 1); // cuántas veces a hay en cada resto
    while r2 != 0 {
        let q = r / r2;
        (r, r2) = (r2, r - q * r2);
        (t, t2) = (t2, t - q * t2);
    }
    t.rem_euclid(m) // solo si el último resto, r, es 1
}
// @fin

fn main() {
    println!("{}", resta(3, 8, 12));
    println!("{}", inverso(3, 11));
}
