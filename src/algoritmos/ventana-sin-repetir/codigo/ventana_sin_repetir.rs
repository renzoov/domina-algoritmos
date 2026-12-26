// @mostrar
use std::collections::HashMap;

fn sin_repetir(t: &str) -> &str {
    let mut ultima = HashMap::new(); // dónde salió cada letra por última vez
    let (mut izq, mut desde, mut largo) = (0, 0, 0);
    for (der, c) in t.bytes().enumerate() {
        if let Some(antes) = ultima.insert(c, der) {
            izq = izq.max(antes + 1); // de un salto, justo detrás; y nunca hacia atrás
        }
        if der + 1 - izq > largo {
            (desde, largo) = (izq, der + 1 - izq);
        }
    }
    &t[desde..desde + largo]
}
// @fin

fn main() {
    println!("{}", sin_repetir("casablanca"));
}
