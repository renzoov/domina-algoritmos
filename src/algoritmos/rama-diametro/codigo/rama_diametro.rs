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

/// Devuelve (lo hondo que es, el mejor camino de dentro)
fn mide(n: &Arbol) -> (i32, i32) {
    let Some(n) = n else { return (-1, 0) };
    let ((izq, a), (der, b)) = (mide(&n.izq), mide(&n.der));
    let gira = izq + 1 + der + 1; // el camino que gira en n
    (izq.max(der) + 1, gira.max(a).max(b)) // arriba solo puede subir un lado
}
// @fin

fn main() {
    let raiz = n(1, n(2, n(4, n(6, None, None), None), n(5, None, n(7, None, None))), None);
    let valor = raiz.as_ref().unwrap().valor;
    assert_eq!(valor, 1);
    println!("{}", mide(&raiz).1);
}
