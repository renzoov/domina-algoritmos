// @mostrar
struct Pila<T> {
    datos: Vec<T>,
}

impl<T> Pila<T> {
    fn nueva() -> Self {
        Pila { datos: Vec::new() }
    }

    fn poner(&mut self, valor: T) {
        self.datos.push(valor);
    }

    // None si está vacía: quien llama tiene que decidir qué hacer
    fn quitar(&mut self) -> Option<T> {
        self.datos.pop()
    }

    fn cima(&self) -> Option<&T> {
        self.datos.last()
    }
}
// @fin

fn main() {
    let mut pila = Pila::nueva();
    for n in [7, 3, 9] {
        pila.poner(n);
    }
    println!("{}", pila.quitar().unwrap());
    println!("{}", pila.cima().unwrap());
}
