// @mostrar
#[derive(Default)]
struct PilaMin(Vec<(i32, i32)>); // parejas: valor y mínimo hasta ahí

impl PilaMin {
    fn minimo(&self) -> Option<i32> {
        self.0.last().map(|p| p.1)
    }
    fn poner(&mut self, x: i32) {
        let m = self.minimo().map_or(x, |m| m.min(x));
        self.0.push((x, m));
    }
    fn quitar(&mut self) -> Option<i32> {
        self.0.pop().map(|p| p.0)
    }
}

#[derive(Default)]
struct ColaMin {
    entra: PilaMin,
    sale: PilaMin,
}

impl ColaMin {
    fn poner(&mut self, x: i32) {
        self.entra.poner(x);
    }
    fn quitar(&mut self) -> Option<i32> {
        if self.sale.0.is_empty() { // se da la vuelta solo cuando hace falta
            while let Some(x) = self.entra.quitar() {
                self.sale.poner(x);
            }
        }
        self.sale.quitar()
    }
    fn minimo(&self) -> Option<i32> {
        [self.entra.minimo(), self.sale.minimo()].into_iter().flatten().min()
    }
}
// @fin

fn main() {
    let mut c = ColaMin::default();
    for x in [5, 3, 4] {
        c.poner(x);
    }
    println!("{}", c.minimo().unwrap());
    println!("{} {}", c.quitar().unwrap(), c.quitar().unwrap());
    println!("{}", c.minimo().unwrap());
}
