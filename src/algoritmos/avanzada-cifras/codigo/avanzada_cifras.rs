// @mostrar
fn sin_cuatro(n: u64) -> u64 {
    let (mut libres, mut pegado) = (0, true); // los que ya van por debajo, y si el límite sigue valiendo
    for letra in n.to_string().bytes() {
        let cifra = u64::from(letra - b'0');
        libres *= 9; // a los libres les vale cualquiera menos el 4
        if pegado {
            libres += cifra - u64::from(cifra > 4); // las menores que la del límite, sin el 4
        }
        pegado = pegado && cifra != 4;
    }
    libres + u64::from(pegado) // el propio límite, si no lleva ningún 4
}
// @fin

fn main() {
    println!("{}", sin_cuatro(2745));
    println!("{}", sin_cuatro(1000000000));
}
