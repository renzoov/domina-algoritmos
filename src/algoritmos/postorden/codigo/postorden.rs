// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn postorden(raiz: &Arbol) -> Vec<i32> {
    let mut sale = vec![];
    visita(raiz, &mut sale);
    sale
}

fn visita(n: &Arbol, sale: &mut Vec<i32>) {
    if let Some(n) = n {
        visita(&n.izq, sale);
        visita(&n.der, sale);
        sale.push(n.valor); // el nodo, al final
    }
}

fn suma(n: &Arbol) -> i32 {
    match n {
        None => 0,
        Some(n) => suma(&n.izq) + suma(&n.der) + n.valor,
    }
}
// @fin

fn nodo(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

fn main() {
    let raiz: Arbol = nodo(4, nodo(2, nodo(1, None, None), nodo(3, None, None)), nodo(6, nodo(5, None, None), nodo(7, None, None)));
    println!("{}", postorden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", suma(&raiz));
}
