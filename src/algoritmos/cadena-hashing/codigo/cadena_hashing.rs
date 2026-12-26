// @mostrar
const BASE: u64 = 256;
const M: u64 = 1_000_003;

struct Huellas {
    h: Vec<u64>, // h[i]: huella de las i primeras letras
    pot: Vec<u64>,
}

impl Huellas {
    fn nuevo(t: &str) -> Self {
        let (mut h, mut pot) = (vec![0], vec![1]);
        for (i, c) in t.bytes().enumerate() {
            h.push((h[i] * BASE + c as u64) % M);
            pot.push(pot[i] * BASE % M);
        }
        Huellas { h, pot }
    }

    fn tramo(&self, i: usize, j: usize) -> u64 { // huella de t[i..j), sin mirar las letras
        (self.h[j] + M - self.h[i] * self.pot[j - i] % M) % M
    }
}
// @fin

fn main() {
    let x = Huellas::nuevo("banana");
    println!("{}", if x.tramo(1, 4) == x.tramo(3, 6) { "si" } else { "no" });
    println!("{}", if x.tramo(0, 3) == x.tramo(1, 4) { "si" } else { "no" });
}
