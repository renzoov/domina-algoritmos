// @mostrar
fn sin_pareja(xs: &[i32]) -> i32 {
    xs.iter().fold(0, |r, x| r ^ x) // los iguales se anulan
}
// @fin

fn main() {
    let xs = [4, 7, 9, 7, 4];
    println!("{}", sin_pareja(&xs));
}
