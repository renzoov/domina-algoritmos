// @mostrar
struct Conjuntos {
    padre: Vec<usize>,
    tam: Vec<usize>, // tamaño del grupo de cada raíz
    cuantos: usize,  // grupos que quedan
}

impl Conjuntos {
    fn nuevo(n: usize) -> Self {
        Self { padre: (0..n).collect(), tam: vec![1; n], cuantos: n }
    }

    fn raiz(&mut self, mut x: usize) -> usize {
        while self.padre[x] != x {
            self.padre[x] = self.padre[self.padre[x]]; // colgar del abuelo
            x = self.padre[x];
        }
        x
    }

    // ¿Ha unido algo?
    fn une(&mut self, a: usize, b: usize) -> bool {
        let (mut a, mut b) = (self.raiz(a), self.raiz(b));
        if a == b {
            return false;
        }
        if self.tam[a] < self.tam[b] {
            (a, b) = (b, a);
        }
        self.padre[b] = a; // el pequeño cuelga del grande
        self.tam[a] += self.tam[b];
        self.cuantos -= 1;
        true
    }

    fn tamano(&mut self, x: usize) -> usize {
        let r = self.raiz(x);
        self.tam[r]
    }
}
// @fin

fn main() {
    let mut c = Conjuntos::nuevo(6);
    println!("{}", if c.une(0, 1) { "si" } else { "no" });
    println!("{}", if c.une(1, 2) { "si" } else { "no" });
    println!("{}", if c.une(0, 2) { "si" } else { "no" });
    println!("{}", c.tamano(2));
    println!("{}", c.cuantos);
}
