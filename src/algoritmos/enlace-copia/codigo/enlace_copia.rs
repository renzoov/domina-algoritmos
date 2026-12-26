// @mostrar
use std::{cell::RefCell, collections::HashMap, rc::Rc};

type Enlace = Rc<RefCell<Nodo>>;

struct Nodo {
    valor: i32,
    sig: Option<Enlace>,
    atajo: Option<Enlace>,
}

fn nodo(valor: i32) -> Enlace {
    Rc::new(RefCell::new(Nodo { valor, sig: None, atajo: None }))
}

fn copiar(inicio: &Enlace) -> Enlace {
    let mut copia = HashMap::new(); // dirección del original → su copia
    let mut n = Some(inicio.clone());
    while let Some(x) = n { // 1. los nodos, sin flechas
        copia.insert(Rc::as_ptr(&x), nodo(x.borrow().valor));
        n = x.borrow().sig.clone();
    }
    let traduce = |e: &Option<Enlace>| e.as_ref().map(|x| copia[&Rc::as_ptr(x)].clone());
    let mut n = Some(inicio.clone());
    while let Some(x) = n { // 2. las flechas, traducidas
        let mut c = copia[&Rc::as_ptr(&x)].borrow_mut();
        c.sig = traduce(&x.borrow().sig);
        c.atajo = traduce(&x.borrow().atajo);
        n = x.borrow().sig.clone();
    }
    copia[&Rc::as_ptr(inicio)].clone()
}
// @fin

fn main() {
    let (a, b, c) = (nodo(7), nodo(3), nodo(9));
    a.borrow_mut().sig = Some(b.clone());
    b.borrow_mut().sig = Some(c.clone());
    for (de, al) in [(&a, &c), (&b, &b), (&c, &a)] {
        de.borrow_mut().atajo = Some(al.clone());
    }
    let nueva = copiar(&a);
    for x in [&a, &b, &c] {
        x.borrow_mut().valor = 0;
    }
    let (mut n, mut sale) = (Some(nueva), vec![]);
    while let Some(x) = n {
        let destino = x.borrow().atajo.clone().unwrap();
        sale.push(format!("{}-{}", x.borrow().valor, destino.borrow().valor));
        n = x.borrow().sig.clone();
    }
    println!("{}", sale.join(" "));
}
