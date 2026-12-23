// @mostrar
struct Conjuntos {
    padre: Vec<usize>,
    rango: Vec<u32>, // altura del árbol de cada raíz
}

impl Conjuntos {
    fn nuevo(n: usize) -> Self {
        Self { padre: (0..n).collect(), rango: vec![0; n] }
    }

    fn raiz(&self, mut x: usize) -> usize {
        while self.padre[x] != x {
            x = self.padre[x];
        }
        x
    }

    fn une(&mut self, a: usize, b: usize) {
        let (mut a, mut b) = (self.raiz(a), self.raiz(b));
        if a == b {
            return;
        }
        if self.rango[a] < self.rango[b] {
            (a, b) = (b, a); // que «a» sea la más alta
        }
        self.padre[b] = a; // la baja cuelga de la alta
        if self.rango[a] == self.rango[b] {
            self.rango[a] += 1; // solo crece si empatan
        }
    }

    fn ramas(&self, mut x: usize) -> usize {
        let mut c = 0;
        while self.padre[x] != x {
            x = self.padre[x];
            c += 1;
        }
        c
    }
}
// @fin

fn main() {
    let mut c = Conjuntos::nuevo(5);
    c.une(0, 1);
    c.une(0, 2);
    c.une(0, 3);
    c.une(0, 4);
    println!("{}", c.ramas(4));
    println!("{}", c.ramas(0));
}
