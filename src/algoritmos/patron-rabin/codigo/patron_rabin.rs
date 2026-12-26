// @mostrar
const BASE: u64 = 256;
const M: u64 = 1_000_003; // un primo

fn buscar(texto: &str, patron: &str) -> Option<usize> {
    let (t, p) = (texto.as_bytes(), patron.as_bytes());
    let (n, m) = (t.len(), p.len());
    if m > n {
        return None;
    }
    let mezcla = |xs: &[u8]| xs.iter().fold(0, |h, &c| (h * BASE + c as u64) % M);
    let (huella, mut ventana) = (mezcla(p), mezcla(&t[..m]));
    let alta = (1..m).fold(1, |a, _| a * BASE % M); // lo que vale la primera letra
    for i in 0..=n - m {
        if ventana == huella && &t[i..i + m] == p {
            return Some(i); // misma huella: se comprueba
        }
        if i + m < n {
            let queda = (ventana + M - t[i] as u64 * alta % M) % M; // sale una letra…
            ventana = (queda * BASE + t[i + m] as u64) % M; // …y entra otra
        }
    }
    None
}
// @fin

fn main() {
    println!("{}", buscar("3141592653", "265").unwrap());
}
