// @mostrar
use std::rc::Rc;

type Arbol = Option<Rc<Nodo>>; // Rc: varios dueños para un mismo nodo

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

struct Versiones {
    raices: Vec<Arbol>,
    creados: usize,
}

impl Versiones {
    fn nuevo() -> Self {
        Self { raices: vec![None], creados: 0 } // la versión 0, vacía
    }

    // Un árbol nuevo que tiene x
    fn con(&mut self, n: &Arbol, x: i32) -> Arbol {
        self.creados += 1;
        let nodo = match n {
            None => Nodo { valor: x, izq: None, der: None },
            Some(n) if x < n.valor => {
                Nodo { valor: n.valor, izq: self.con(&n.izq, x), der: n.der.clone() }
            }
            Some(n) => Nodo { valor: n.valor, izq: n.izq.clone(), der: self.con(&n.der, x) },
        };
        Some(Rc::new(nodo))
    }

    fn inserta(&mut self, x: i32) {
        let ultima = self.raices[self.raices.len() - 1].clone();
        let nueva = self.con(&ultima, x);
        self.raices.push(nueva);
    }

    fn esta(&self, version: usize, x: i32) -> bool {
        let mut n = &self.raices[version];
        while let Some(m) = n {
            if m.valor == x {
                return true;
            }
            n = if x < m.valor { &m.izq } else { &m.der };
        }
        false
    }
}
// @fin

fn main() {
    let mut v = Versiones::nuevo();
    v.inserta(4);
    v.inserta(2);
    v.inserta(6);
    v.inserta(8);
    println!("{}", if v.esta(3, 8) { "si" } else { "no" });
    println!("{}", if v.esta(4, 8) { "si" } else { "no" });
    println!("{}", v.creados);
}
