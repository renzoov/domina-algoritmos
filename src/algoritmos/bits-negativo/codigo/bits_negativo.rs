// @mostrar
fn en_bits(x: i32) -> String {
    format!("{:08b}", x as u8) // as u8 se queda con los 8 últimos
}

fn con_signo(b: i32) -> i32 {
    i32::from(b as u8 as i8) // de 0 a 255 → de -128 a 127
}
// @fin

fn main() {
    println!("{}", en_bits(-5));
    println!("{}", con_signo(251));
}
