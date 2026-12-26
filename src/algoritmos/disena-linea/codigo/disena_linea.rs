// @mostrar
use std::collections::{BinaryHeap, HashMap, HashSet};

#[derive(Default)]
struct Red {
    reloj: u32,
    mensajes: HashMap<String, Vec<(u32, String)>>, // en orden
    siguen: HashMap<String, HashSet<String>>,
}

impl Red {
    fn sigue(&mut self, a: &str, b: &str) {
        self.siguen.entry(a.into()).or_default().insert(b.into());
    }

    fn publica(&mut self, quien: &str, texto: &str) {
        self.reloj += 1;
        self.mensajes.entry(quien.into()).or_default().push((self.reloj, texto.into()));
    }

    fn linea(&self, quien: &str, k: usize) -> Vec<&str> {
        let mut quienes: HashSet<&str> = HashSet::from([quien]);
        quienes.extend(self.siguen.get(quien).into_iter().flatten().map(|s| s.as_str()));
        // una cabeza por lista: su mensaje más nuevo. BinaryHeap da el mayor
        let mut cabezas = BinaryHeap::new();
        for x in quienes {
            if let Some(xs) = self.mensajes.get(x) {
                cabezas.push((xs[xs.len() - 1].0, x, xs.len() - 1));
            }
        }
        let mut sale = vec![];
        while sale.len() < k {
            let Some((_, x, i)) = cabezas.pop() else { break };
            let xs = &self.mensajes[x];
            sale.push(xs[i].1.as_str());
            if i > 0 {
                cabezas.push((xs[i - 1].0, x, i - 1)); // el anterior de la misma
            }
        }
        sale
    }
}
// @fin

fn main() {
    let mut r = Red::default();
    r.sigue("ana", "luis");
    r.sigue("ana", "eva");
    for (q, t) in [("luis", "m1"), ("eva", "m2"), ("sara", "m3"), ("luis", "m4"), ("ana", "m5")] {
        r.publica(q, t);
    }
    println!("{}", r.linea("ana", 3).join(" "));
}
