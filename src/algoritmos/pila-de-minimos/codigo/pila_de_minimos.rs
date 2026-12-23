// @mostrar
#[derive(Default)]
struct PilaDeMinimos {
    datos: Vec<i32>,
    minimos: Vec<i32>,
}

impl PilaDeMinimos {
    fn poner(&mut self, valor: i32) {
        self.datos.push(valor);
        let menor = self.minimos.last().map_or(valor, |&m| m.min(valor));
        self.minimos.push(menor);
    }

    fn quitar(&mut self) -> Option<i32> {
        self.minimos.pop();
        self.datos.pop()
    }

    fn minimo(&self) -> Option<i32> {
        self.minimos.last().copied()
    }
}
// @fin

fn main() {
    let mut pila = PilaDeMinimos::default();
    for n in [5, 7, 3] {
        pila.poner(n);
    }
    println!("{}", pila.minimo().unwrap());
    pila.quitar();
    println!("{}", pila.minimo().unwrap());
}
