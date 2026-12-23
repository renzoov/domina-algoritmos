// @mostrar
fn casas(monedas: &[i32]) -> Vec<i32> {
    let mut mejor: Vec<i32> = vec![]; // mejor[i]: usando solo las casas 0 a i
    for (i, &hay) in monedas.iter().enumerate() {
        let sin_ella = if i > 0 { mejor[i - 1] } else { 0 };
        let con_ella = hay + if i > 1 { mejor[i - 2] } else { 0 };
        mejor.push(sin_ella.max(con_ella));
    }
    mejor
}
// @fin

fn main() {
    let xs = [6, 7, 1, 3, 8, 2, 4];
    println!("{}", casas(&xs).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
