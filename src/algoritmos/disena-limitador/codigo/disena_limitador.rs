// @mostrar
use std::collections::HashMap;

struct Limitador {
    caben: f64,
    por_segundo: f64,
    cubos: HashMap<String, (f64, f64)>, // quién -> fichas y última vez
}

impl Limitador {
    fn deja_pasar(&mut self, quien: &str, ahora: f64) -> bool {
        let (fichas, antes) = self.cubos.entry(quien.to_string()).or_insert((self.caben, ahora));
        *fichas = (*fichas + (ahora - *antes) * self.por_segundo).min(self.caben); // las que han caído desde entonces
        *antes = ahora;
        let pasa = *fichas >= 1.0;
        if pasa {
            *fichas -= 1.0; // pasar gasta una
        }
        pasa
    }
}
// @fin

fn main() {
    let mut l = Limitador { caben: 3.0, por_segundo: 1.0, cubos: HashMap::new() };
    let sale: Vec<&str> = [0, 0, 0, 0, 1, 1, 5]
        .iter()
        .map(|&t| if l.deja_pasar("ana", t as f64) { "si" } else { "no" })
        .collect();
    println!("{}", sale.join(" "));
}
