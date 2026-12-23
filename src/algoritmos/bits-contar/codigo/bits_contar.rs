// @mostrar
fn cuenta_unos(mut x: u32) -> u32 {
    let mut unos = 0; // ya hecho: x.count_ones()
    while x != 0 {
        x &= x - 1; // apaga el último 1
        unos += 1;
    }
    unos
}
// @fin

fn main() {
    println!("{}", cuenta_unos(44));
    println!("{}", cuenta_unos(255));
}
