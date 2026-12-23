// @mostrar
struct Cola<T> {
    entrada: Vec<T>,
    salida: Vec<T>,
}

impl<T> Cola<T> {
    fn nueva() -> Self {
        Cola { entrada: Vec::new(), salida: Vec::new() }
    }

    fn meter(&mut self, valor: T) {
        self.entrada.push(valor);
    }

    fn sacar(&mut self) -> Option<T> {
        if self.salida.is_empty() { // solo si está vacía
            while let Some(x) = self.entrada.pop() {
                self.salida.push(x);
            }
        }
        self.salida.pop()
    }
}
// @fin

fn main() {
    let mut cola = Cola::nueva();
    for n in [1, 2, 3] {
        cola.meter(n);
    }
    println!("{}", cola.sacar().unwrap());
    cola.meter(4);
    while let Some(n) = cola.sacar() {
        println!("{n}");
    }
}
