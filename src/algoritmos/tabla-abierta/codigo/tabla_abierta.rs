// @mostrar
#[derive(Clone, PartialEq)]
enum Casilla {
    Libre,
    Borrada,
    Con(usize),
}
use Casilla::*;

struct Conjunto {
    datos: Vec<Casilla>,
}

impl Conjunto {
    fn nuevo(casillas: usize) -> Self {
        Conjunto { datos: vec![Libre; casillas] }
    }

    fn buscar(&self, llave: usize) -> Option<usize> {
        let n = self.datos.len();
        for i in 0..n {
            let c = (llave + i) % n;
            match self.datos[c] {
                Con(x) if x == llave => return Some(c),
                Libre => return None, // aquí se corta el camino
                _ => {}
            }
        }
        None
    }

    fn meter(&mut self, llave: usize) -> bool {
        if self.buscar(llave).is_some() {
            return true;
        }
        let n = self.datos.len();
        for i in 0..n {
            let c = (llave + i) % n;
            if !matches!(self.datos[c], Con(_)) {
                self.datos[c] = Con(llave); // libre o borrada
                return true;
            }
        }
        false // está llena
    }

    fn borrar(&mut self, llave: usize) {
        if let Some(c) = self.buscar(llave) {
            self.datos[c] = Borrada;
        }
    }
}
// @fin

fn main() {
    let mut tabla = Conjunto::nuevo(7);
    for n in [10, 17, 4] {
        tabla.meter(n);
    }
    tabla.borrar(17);
    for n in [4, 17] {
        println!("{}", if tabla.buscar(n).is_some() { "si" } else { "no" });
    }
}
