// @mostrar
use std::{cell::RefCell, collections::HashMap, rc::Rc};

type Enlace = Rc<Nodo>;

struct Nodo {
    valor: i32,
    vecinos: RefCell<Vec<Enlace>>,
}

fn nodo(valor: i32) -> Enlace {
    Rc::new(Nodo { valor, vecinos: RefCell::new(vec![]) })
}

fn clonar(inicio: &Enlace) -> Enlace {
    let mut copia = HashMap::from([(Rc::as_ptr(inicio), nodo(inicio.valor))]); // original → su copia
    let mut pendientes = vec![inicio.clone()];
    while let Some(n) = pendientes.pop() {
        for v in n.vecinos.borrow().iter() {
            let otra = copia.entry(Rc::as_ptr(v)).or_insert_with(|| {
                pendientes.push(v.clone()); // primera vez que se ve
                nodo(v.valor)
            });
            let otra = otra.clone();
            copia[&Rc::as_ptr(&n)].vecinos.borrow_mut().push(otra); // siempre se une con la copia
        }
    }
    copia[&Rc::as_ptr(inicio)].clone()
}
// @fin

fn main() {
    let nodos: Vec<Enlace> = (1..=4).map(nodo).collect();
    for (i, vs) in [[1, 3], [0, 2], [1, 3], [0, 2]].iter().enumerate() {
        nodos[i].vecinos.borrow_mut().extend(vs.iter().map(|&v: &usize| nodos[v].clone()));
    }
    let uno = clonar(&nodos[0]);
    for n in &nodos {
        n.vecinos.borrow_mut().clear();
    }
    let vecino = |n: &Enlace, i: usize| n.vecinos.borrow()[i].clone();
    let dos = vecino(&uno, 0);
    let todos = [uno.clone(), dos.clone(), vecino(&dos, 1), vecino(&uno, 1)];
    let sale: Vec<String> = todos.iter().map(|n| format!("{}:{},{}", n.valor, vecino(n, 0).valor, vecino(n, 1).valor)).collect();
    println!("{}", sale.join(" "));
}
