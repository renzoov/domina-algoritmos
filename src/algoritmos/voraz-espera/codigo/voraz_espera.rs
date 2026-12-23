// @mostrar
fn espera(minutos: &[u32]) -> u32 {
    let (mut total, mut reloj) = (0, 0);
    for m in minutos {
        total += reloj; // lo que ha esperado esta persona
        reloj += m;
    }
    total
}
// @fin

fn main() {
    let xs = [6, 1, 4, 2];
    let ys = [1, 2, 4, 6];
    println!("{}", espera(&xs));
    println!("{}", espera(&ys));
}
