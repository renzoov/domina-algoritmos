// @mostrar
fn cima(lista: &[i32]) -> usize {
    let (mut izq, mut der) = (0, lista.len() - 1); // al menos un dato
    while izq < der {
        let tercio = (der - izq) / 3;
        let (a, b) = (izq + tercio, der - tercio);
        if lista[a] < lista[b] {
            izq = a + 1; // en a todavía se sube
        } else {
            der = b - 1; // en b ya se baja
        }
    }
    izq
}
// @fin

fn main() {
    println!("{}", cima(&[2, 5, 9, 14, 17, 11, 6, 3]));
}
