// @mostrar
// Los nodos viven en un Vec y las flechas son posiciones de ese Vec
struct Nodo {
    valor: i32,
    anterior: Option<usize>,
    siguiente: Option<usize>,
}

#[derive(Default)]
struct ListaDoble {
    nodos: Vec<Nodo>,
    inicio: Option<usize>,
    fin: Option<usize>,
}

impl ListaDoble {
    fn agregar(&mut self, valor: i32) -> usize {
        let nuevo = self.nodos.len();
        self.nodos.push(Nodo { valor, anterior: self.fin, siguiente: None });
        match self.fin {
            None => self.inicio = Some(nuevo),
            Some(f) => self.nodos[f].siguiente = Some(nuevo),
        }
        self.fin = Some(nuevo);
        nuevo
    }

    fn quitar(&mut self, i: usize) {
        let (anterior, siguiente) = (self.nodos[i].anterior, self.nodos[i].siguiente);
        match anterior {
            None => self.inicio = siguiente,
            Some(a) => self.nodos[a].siguiente = siguiente,
        }
        match siguiente {
            None => self.fin = anterior,
            Some(s) => self.nodos[s].anterior = anterior,
        }
    }
}
// @fin

fn main() {
    let mut lista = ListaDoble::default();
    lista.agregar(7);
    let medio = lista.agregar(3);
    lista.agregar(9);
    lista.quitar(medio);
    let mut nodo = lista.fin;
    while let Some(i) = nodo {
        println!("{}", lista.nodos[i].valor);
        nodo = lista.nodos[i].anterior;
    }
}
