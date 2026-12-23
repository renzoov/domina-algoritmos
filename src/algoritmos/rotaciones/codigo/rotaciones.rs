// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn rotar_derecha(n: Arbol) -> Arbol {
    let mut n = n?;
    let Some(mut sube) = n.izq.take() else { return Some(n) };
    n.izq = sube.der.take(); // el del medio cambia de padre
    sube.der = Some(n);
    Some(sube) // la nueva raíz
}

fn rotar_izquierda(n: Arbol) -> Arbol {
    let mut n = n?;
    let Some(mut sube) = n.der.take() else { return Some(n) };
    n.der = sube.izq.take();
    sube.izq = Some(n);
    Some(sube)
}

fn preorden(n: &Arbol) -> Vec<i32> {
    match n {
        None => vec![],
        Some(n) => [vec![n.valor], preorden(&n.izq), preorden(&n.der)].concat(),
    }
}
// @fin

fn nodo(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

fn main() {
    let mut raiz: Arbol = nodo(6, nodo(4, nodo(2, None, None), nodo(5, None, None)), nodo(7, None, None));
    println!("{}", preorden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    raiz = rotar_derecha(raiz);
    println!("{}", preorden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    raiz = rotar_izquierda(raiz);
    println!("{}", preorden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
