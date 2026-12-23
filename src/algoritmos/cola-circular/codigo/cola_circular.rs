// @mostrar
struct Cola {
    datos: Vec<i32>,
    frente: usize,
    cantidad: usize,
}

impl Cola {
    fn nueva(capacidad: usize) -> Self {
        Cola { datos: vec![0; capacidad], frente: 0, cantidad: 0 }
    }

    fn meter(&mut self, valor: i32) -> bool {
        if self.cantidad == self.datos.len() {
            return false; // está llena
        }
        let libre = (self.frente + self.cantidad) % self.datos.len();
        self.datos[libre] = valor;
        self.cantidad += 1;
        true
    }

    fn sacar(&mut self) -> Option<i32> {
        if self.cantidad == 0 {
            return None;
        }
        let valor = self.datos[self.frente];
        self.frente = (self.frente + 1) % self.datos.len();
        self.cantidad -= 1;
        Some(valor)
    }
}
// @fin

fn main() {
    let mut cola = Cola::nueva(3);
    for n in [7, 3, 9] {
        cola.meter(n);
    }
    println!("{}", cola.sacar().unwrap());
    cola.meter(5);
    while let Some(n) = cola.sacar() {
        println!("{n}");
    }
}
