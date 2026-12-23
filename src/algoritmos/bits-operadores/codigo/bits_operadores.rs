// @mostrar
fn opera(a: u32, b: u32) -> [u32; 5] {
    [
        a & b,  // y: 1 si los dos son 1
        a | b,  // o: 1 si alguno es 1
        a ^ b,  // o exclusivo: 1 si son distintos
        a << 1, // un puesto a la izquierda: el doble
        a >> 1, // un puesto a la derecha: la mitad
    ]
}
// @fin

fn main() {
    println!("{}", opera(12, 10).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
