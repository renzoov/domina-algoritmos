// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn preorden(raiz: &Arbol) -> Vec<i32> {
    let mut sale = vec![];
    visita(raiz, &mut sale);
    sale
}

fn visita(n: &Arbol, sale: &mut Vec<i32>) {
    if let Some(n) = n {
        sale.push(n.valor); // primero el nodo
        visita(&n.izq, sale);
        visita(&n.der, sale);
    }
}

fn con_pila(raiz: &Arbol) -> Vec<i32> {
    let (mut sale, mut pila) = (vec![], vec![raiz]);
    while let Some(n) = pila.pop() {
        if let Some(n) = n {
            sale.push(n.valor);
            pila.push(&n.der); // la derecha entra antes...
            pila.push(&n.izq); // ...para que la izquierda salga antes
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
    println!("{}", preorden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", con_pila(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
