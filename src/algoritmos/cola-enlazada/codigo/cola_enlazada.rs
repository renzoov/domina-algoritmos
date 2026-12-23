// @mostrar
use std::cell::RefCell;
use std::rc::Rc;

type Enlace = Option<Rc<RefCell<Nodo>>>;

struct Nodo {
    valor: i32,
    siguiente: Enlace,
}

#[derive(Default)]
struct Cola {
    frente: Enlace,
    ultimo: Enlace, // Rc permite que dos señalen al mismo nodo
}

impl Cola {
    fn meter(&mut self, valor: i32) {
        let nuevo = Rc::new(RefCell::new(Nodo { valor, siguiente: None }));
        match self.ultimo.replace(Rc::clone(&nuevo)) {
            Some(viejo) => viejo.borrow_mut().siguiente = Some(nuevo),
            None => self.frente = Some(nuevo), // estaba vacía
        }
    }

    fn sacar(&mut self) -> Option<i32> {
        let nodo = self.frente.take()?;
        self.frente = nodo.borrow_mut().siguiente.take();
        if self.frente.is_none() {
            self.ultimo = None; // se quedó vacía
        }
        let valor = nodo.borrow().valor;
        Some(valor)
    }
}
// @fin

fn main() {
    let mut cola = Cola::default();
    cola.meter(7);
    cola.meter(3);
    println!("{}", cola.sacar().unwrap());
    println!("{}", cola.sacar().unwrap());
    cola.meter(9);
    println!("{}", cola.sacar().unwrap());
}
