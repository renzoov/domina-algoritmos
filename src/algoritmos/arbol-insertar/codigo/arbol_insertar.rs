// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn insertar(n: Arbol, x: i32) -> Arbol {
    let Some(mut n) = n else {
        // aquí hay un hueco: es su sitio
        return Some(Box::new(Nodo { valor: x, izq: None, der: None }));
    };
    if x < n.valor {
        n.izq = insertar(n.izq.take(), x);
    } else if x > n.valor {
        n.der = insertar(n.der.take(), x);
    }
    Some(n) // si ya estaba, no cambia nada
}

fn en_orden(n: &Arbol) -> Vec<i32> {
    match n {
        None => vec![],
        Some(n) => [en_orden(&n.izq), vec![n.valor], en_orden(&n.der)].concat(),
    }
}
// @fin

fn main() {
    let mut raiz: Arbol = None;
    raiz = insertar(raiz, 8);
    raiz = insertar(raiz, 3);
    raiz = insertar(raiz, 10);
    raiz = insertar(raiz, 1);
    raiz = insertar(raiz, 6);
    raiz = insertar(raiz, 3);
    println!("{}", en_orden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
