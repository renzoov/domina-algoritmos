// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn cuenta(n: &Arbol) -> usize {
    match n {
        None => 0,
        Some(n) => 1 + cuenta(&n.izq) + cuenta(&n.der),
    }
}

fn altura(n: &Arbol) -> i32 {
    match n {
        None => -1, // para que una hoja valga 0
        Some(n) => 1 + altura(&n.izq).max(altura(&n.der)),
    }
}
// @fin

fn nodo(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

fn main() {
    let raiz: Arbol = nodo(8, nodo(3, nodo(1, None, None), nodo(6, nodo(4, None, None), None)), nodo(10, None, nodo(14, None, None)));
    println!("{}", cuenta(&raiz));
    println!("{}", altura(&raiz));
}
