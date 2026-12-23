// @mostrar
fn un_bit(x: u32, p: u32) -> [u32; 4] {
    [
        (x >> p) & 1,  // consultar: 0 o 1
        x | (1 << p),  // encender
        x & !(1 << p), // apagar: en Rust, «al revés» se escribe !
        x ^ (1 << p),  // cambiar
    ]
}
// @fin

fn main() {
    println!("{}", un_bit(42, 3).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", un_bit(42, 2).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
