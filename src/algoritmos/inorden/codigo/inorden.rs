// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn inorden(raiz: &Arbol) -> Vec<i32> {
    let mut sale = vec![];
    visita(raiz, &mut sale);
    sale
}

fn visita(n: &Arbol, sale: &mut Vec<i32>) {
    if let Some(n) = n {
        visita(&n.izq, sale);
        sale.push(n.valor); // el nodo, en medio
        visita(&n.der, sale);
    }
}

fn con_pila(raiz: &Arbol) -> Vec<i32> {
    let (mut sale, mut pila, mut n) = (vec![], vec![], raiz);
    loop {
        while let Some(x) = n {
            pila.push(x); // baja por la izquierda
            n = &x.izq;
        }
        let Some(x) = pila.pop() else { return sale };
        sale.push(x.valor);
        n = &x.der; // y ahora, su derecha
    }
}
// @fin

fn nodo(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

fn main() {
    let raiz: Arbol = nodo(4, nodo(2, nodo(1, None, None), nodo(3, None, None)), nodo(6, nodo(5, None, None), nodo(7, None, None)));
    println!("{}", inorden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", con_pila(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
