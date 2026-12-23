// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn esta(mut n: &Arbol, x: i32) -> bool {
    while let Some(nodo) = n {
        if x == nodo.valor {
            return true;
        }
        n = if x < nodo.valor { &nodo.izq } else { &nodo.der };
    }
    false // se acabó el camino
}

fn esta_recursivo(n: &Arbol, x: i32) -> bool {
    match n {
        None => false,
        Some(n) if x == n.valor => true,
        Some(n) => esta_recursivo(if x < n.valor { &n.izq } else { &n.der }, x),
    }
}
// @fin

fn nodo(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

fn main() {
    let raiz: Arbol = nodo(8, nodo(3, nodo(1, None, None), nodo(6, nodo(4, None, None), nodo(7, None, None))), nodo(10, None, nodo(14, nodo(13, None, None), None)));
    println!("{}", if esta(&raiz, 7) { "si" } else { "no" });
    println!("{}", if esta(&raiz, 5) { "si" } else { "no" });
    println!("{}", if esta_recursivo(&raiz, 7) { "si" } else { "no" });
    println!("{}", if esta_recursivo(&raiz, 5) { "si" } else { "no" });
}
