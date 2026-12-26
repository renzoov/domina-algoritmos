// @mostrar
fn son_anagramas(a: &str, b: &str) -> bool {
    if a.len() != b.len() {
        return false;
    }
    let mut veces = [0i32; 26]; // un contador por letra, de la a a la z
    for (x, y) in a.bytes().zip(b.bytes()) {
        veces[(x - b'a') as usize] += 1; // la primera suma
        veces[(y - b'a') as usize] -= 1; // la segunda resta
    }
    veces.iter().all(|&v| v == 0) // todo compensado
}
// @fin

fn main() {
    for (a, b) in [("roma", "amor"), ("masa", "sama"), ("casa", "saca"), ("casa", "cosa")] {
        println!("{}", if son_anagramas(a, b) { "si" } else { "no" });
    }
}
