// @mostrar
struct Conjuntos {
    padre: Vec<usize>,
}

impl Conjuntos {
    fn nuevo(n: usize) -> Self {
        Self { padre: (0..n).collect() } // cada uno, solo en su grupo
    }

    fn raiz(&self, mut x: usize) -> usize {
        while self.padre[x] != x {
            x = self.padre[x]; // la raíz es su propio padre
        }
        x
    }

    fn une(&mut self, a: usize, b: usize) {
        let (ra, rb) = (self.raiz(a), self.raiz(b));
        self.padre[ra] = rb;
    }

    fn juntos(&self, a: usize, b: usize) -> bool {
        self.raiz(a) == self.raiz(b)
    }
}
// @fin

fn main() {
    let mut c = Conjuntos::nuevo(6);
    c.une(0, 1);
    c.une(2, 3);
    c.une(1, 3);
    println!("{}", if c.juntos(0, 2) { "si" } else { "no" });
    println!("{}", if c.juntos(0, 5) { "si" } else { "no" });
}
