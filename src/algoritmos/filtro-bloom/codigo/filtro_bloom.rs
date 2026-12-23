// @mostrar
struct FiltroBloom {
    bits: Vec<bool>,
}

impl FiltroBloom {
    fn nuevo(m: usize) -> Self {
        Self { bits: vec![false; m] }
    }

    // Tres funciones hash
    fn casillas(&self, s: &str) -> [usize; 3] {
        [31, 37, 41].map(|k| {
            let h = s.chars().fold(0, |h, letra| (h * k + letra as usize) % 1_000_003);
            h % self.bits.len()
        })
    }

    fn agrega(&mut self, s: &str) {
        for i in self.casillas(s) {
            self.bits[i] = true;
        }
    }

    // false es seguro; true, solo quizá
    fn quiza(&self, s: &str) -> bool {
        self.casillas(s).iter().all(|&i| self.bits[i])
    }
}
// @fin

fn main() {
    let mut f = FiltroBloom::nuevo(16);
    f.agrega("sol");
    f.agrega("mar");
    println!("{}", if f.quiza("sol") { "si" } else { "no" });
    println!("{}", if f.quiza("luz") { "si" } else { "no" });
    println!("{}", if f.quiza("rio") { "si" } else { "no" });
}
