// @mostrar
fn mezcla(texto: &str) -> u64 { // un hash de 31 bits, bien revuelto
    let mut h = 2026;
    for letra in texto.bytes() {
        h = (h * 48271 + letra as u64) % 2147483647;
    }
    for _ in 0..3 {
        h = (h ^ (h >> 15)) * 48271 % 2147483647;
    }
    h
}

struct CountMin {
    filas: Vec<(u64, Vec<u32>)>,
}

impl CountMin {
    fn nueva(ancho: usize) -> Self {
        Self { filas: [48271, 69621, 16807].map(|k| (k, vec![0; ancho])).into() }
    }

    fn pasa(&mut self, x: &str) {
        for (k, fila) in &mut self.filas {
            let i = mezcla(x) * *k % 2147483647 % fila.len() as u64; // cada fila mezcla a su manera
            fila[i as usize] += 1;
        }
    }

    fn veces(&self, x: &str) -> u32 { // la que menos se ha mezclado con otros
        let cuenta = |(k, fila): &(u64, Vec<u32>)| fila[(mezcla(x) * k % 2147483647 % fila.len() as u64) as usize];
        self.filas.iter().map(cuenta).min().unwrap()
    }
}
// @fin

fn main() {
    let mut c = CountMin::nueva(6);
    for x in "sol sol mar sol luz mar sol pez rio sol flor mar".split(' ') {
        c.pasa(x);
    }
    println!("{} {} {} {}", c.veces("sol"), c.veces("mar"), c.veces("luz"), c.veces("nube"));
}
