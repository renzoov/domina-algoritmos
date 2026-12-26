// @mostrar
fn pasos(n: u32, i: u32) -> u32 { // el texto son n letras a, sin ninguna b
    let mut cuenta = 0;
    for fin in (i + 1..=n).rev() { // un a+ desde i: primero, todo lo que pueda; después, una menos
        cuenta += 1 + pasos(n, fin); // otra vuelta del + de fuera; la b nunca aparece
    }
    cuenta
}
// @fin

fn main() {
    for n in [5, 10, 20] {
        println!("{}", pasos(n, 0));
    }
}
