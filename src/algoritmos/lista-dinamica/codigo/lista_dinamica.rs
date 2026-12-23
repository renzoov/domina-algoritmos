use std::io::{self, BufRead};

// @mostrar
struct ListaDinamica {
    datos: Box<[i32]>,
    cantidad: usize,
}

impl ListaDinamica {
    fn nueva() -> Self {
        ListaDinamica { datos: vec![0; 1].into_boxed_slice(), cantidad: 0 }
    }

    fn agregar(&mut self, valor: i32) {
        if self.cantidad == self.datos.len() {
            self.mudar(self.datos.len() * 2);
        }
        self.datos[self.cantidad] = valor;
        self.cantidad += 1;
    }

    fn quitar(&mut self) -> Option<i32> {
        if self.cantidad == 0 {
            return None;
        }
        self.cantidad -= 1;
        let valor = self.datos[self.cantidad];
        if self.cantidad > 0 && self.cantidad == self.datos.len() / 4 {
            self.mudar(self.datos.len() / 2);
        }
        Some(valor)
    }

    fn mudar(&mut self, capacidad: usize) {
        let mut nuevos = vec![0; capacidad].into_boxed_slice();
        for i in 0..self.cantidad {
            nuevos[i] = self.datos[i];
        }
        self.datos = nuevos;
    }
}
// @fin

// Cada línea trae números para agregar y guiones para quitar el último. Muestra cantidad/capacidad y la lista
fn main() {
    for linea in io::stdin().lock().lines() {
        let mut lista = ListaDinamica::nueva();
        for campo in linea.unwrap().split_whitespace() {
            if campo == "-" {
                lista.quitar();
            } else {
                lista.agregar(campo.parse().unwrap());
            }
        }
        let vistos: Vec<String> = lista.datos[..lista.cantidad].iter().map(|n| n.to_string()).collect();
        println!("{}", format!("{}/{}: {}", lista.cantidad, lista.datos.len(), vistos.join(" ")).trim_end());
    }
}
