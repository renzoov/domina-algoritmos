// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

use std::collections::VecDeque;

fn por_niveles(raiz: &Arbol) -> Vec<i32> {
    let (mut sale, mut cola) = (vec![], VecDeque::from([raiz]));
    while let Some(n) = cola.pop_front() {
        // sale el que lleva más tiempo
        if let Some(n) = n {
            sale.push(n.valor);
            cola.push_back(&n.izq);
            cola.push_back(&n.der);
        }
    }
    sale
}
// @fin

fn nodo(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

fn main() {
    let raiz: Arbol = nodo(4, nodo(2, nodo(1, None, None), nodo(3, None, None)), nodo(6, nodo(5, None, None), nodo(7, None, None)));
    println!("{}", por_niveles(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
