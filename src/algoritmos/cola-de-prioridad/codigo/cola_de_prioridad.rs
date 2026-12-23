// @mostrar
use std::cmp::Reverse;
use std::collections::BinaryHeap;

struct ColaDePrioridad {
    // BinaryHeap da el mayor; Reverse le da la vuelta
    datos: BinaryHeap<Reverse<(i32, i32, String)>>,
    turno: i32,
}

impl ColaDePrioridad {
    fn nuevo() -> Self {
        Self { datos: BinaryHeap::new(), turno: 0 }
    }

    fn meter(&mut self, tarea: &str, urgencia: i32) {
        self.datos.push(Reverse((urgencia, self.turno, tarea.to_string())));
        self.turno += 1; // para desempatar por llegada
    }

    fn sacar(&mut self) -> String {
        self.datos.pop().expect("hay tareas").0.2
    }
}
// @fin

fn main() {
    let mut c = ColaDePrioridad::nuevo();
    c.meter("correo", 3);
    c.meter("fuego", 1);
    c.meter("foto", 3);
    println!("{}", c.sacar());
    println!("{}", c.sacar());
    println!("{}", c.sacar());
}
