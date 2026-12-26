fn n(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn comun(n: &Arbol, a: i32, b: i32) -> Option<&Nodo> {
    let n = n.as_deref()?;
    if n.valor == a || n.valor == b {
        return Some(n); // es uno de los dos
    }
    match (comun(&n.izq, a, b), comun(&n.der, a, b)) {
        (Some(_), Some(_)) => Some(n), // uno por cada lado: es este
        (izq, der) => izq.or(der), // lo que haya encontrado un lado
    }
}
// @fin

fn main() {
    let raiz = n(3, n(5, n(6, None, None), n(2, n(7, None, None), n(4, None, None))), n(1, n(0, None, None), n(8, None, None)));
    let valor = |a, b| comun(&raiz, a, b).unwrap().valor;
    println!("{} {} {}", valor(7, 6), valor(5, 4), valor(7, 8));
}
