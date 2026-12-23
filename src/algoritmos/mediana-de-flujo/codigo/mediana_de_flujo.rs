// @mostrar
use std::cmp::Reverse;
use std::collections::BinaryHeap;

struct Flujo {
    bajos: BinaryHeap<i32>,          // da el mayor
    altos: BinaryHeap<Reverse<i32>>, // da el menor
}

impl Flujo {
    fn nuevo() -> Self {
        Self { bajos: BinaryHeap::new(), altos: BinaryHeap::new() }
    }

    fn meter(&mut self, x: i32) {
        self.bajos.push(x);
        self.altos.extend(self.bajos.pop().map(Reverse)); // pasa el mayor
        if self.altos.len() > self.bajos.len() {
            self.bajos.extend(self.altos.pop().map(|r| r.0)); // vuelve el menor
        }
    }

    fn mediana(&self) -> f64 {
        let bajo = f64::from(*self.bajos.peek().expect("hay datos"));
        match self.altos.peek() {
            Some(r) if self.altos.len() == self.bajos.len() => (bajo + f64::from(r.0)) / 2.0,
            _ => bajo,
        }
    }
}
// @fin

fn main() {
    let mut f = Flujo::nuevo();
    f.meter(5);
    f.meter(2);
    f.meter(8);
    println!("{}", f.mediana());
    f.meter(9);
    f.meter(1);
    println!("{}", f.mediana());
}
