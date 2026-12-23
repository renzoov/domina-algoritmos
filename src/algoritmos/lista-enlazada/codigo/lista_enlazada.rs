// @mostrar
struct Nodo {
    valor: i32,
    siguiente: Option<Box<Nodo>>,
}

struct Lista {
    inicio: Option<Box<Nodo>>,
}

impl Lista {
    fn agregar_al_principio(&mut self, valor: i32) {
        let siguiente = self.inicio.take(); // saca al que era el primero
        self.inicio = Some(Box::new(Nodo { valor, siguiente }));
    }

    fn posicion(&self, valor: i32) -> i32 {
        let mut nodo = &self.inicio;
        let mut i = 0;
        while let Some(n) = nodo {
            if n.valor == valor {
                return i;
            }
            nodo = &n.siguiente;
            i += 1;
        }
        -1
    }

    fn valores(&self) -> Vec<i32> {
        let mut vistos = Vec::new();
        let mut nodo = &self.inicio;
        while let Some(n) = nodo {
            vistos.push(n.valor);
            nodo = &n.siguiente;
        }
        vistos
    }
}
// @fin

fn main() {
    let mut lista = Lista { inicio: None };
    for n in [9, 3, 7] {
        lista.agregar_al_principio(n);
    }
    println!("{}", lista.valores().iter().map(|n| n.to_string()).collect::<Vec<_>>().join(" "));
    println!("{} {}", lista.posicion(9), lista.posicion(4));
}
