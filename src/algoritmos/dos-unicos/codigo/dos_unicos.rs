// @mostrar
fn unicos(xs: &mut [i32]) -> usize {
    let mut escribe = 0; // hasta aquí, la lista ya está limpia
    for lee in 0..xs.len() { // este mira todos
        if escribe == 0 || xs[lee] != xs[escribe - 1] {
            xs[escribe] = xs[lee]; // nuevo: se queda
            escribe += 1;
        }
    }
    escribe // cuántos valen
}
// @fin

fn main() {
    let mut xs = [1, 1, 2, 2, 2, 5];
    let n = unicos(&mut xs);
    println!("{n}");
    println!("{}", xs[..n].iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
