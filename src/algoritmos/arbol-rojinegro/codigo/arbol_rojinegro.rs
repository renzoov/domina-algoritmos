// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    roja: bool,
    izq: Arbol,
    der: Arbol,
}

fn es_roja(n: &Arbol) -> bool {
    n.as_ref().is_some_and(|n| n.roja) // el vacío cuenta como negro
}

fn rotar_izquierda(mut n: Box<Nodo>) -> Box<Nodo> {
    let mut sube = n.der.take().expect("hay hijo derecho");
    n.der = sube.izq.take();
    sube.roja = n.roja; // hereda el color
    n.roja = true;
    sube.izq = Some(n);
    sube
}

fn rotar_derecha(mut n: Box<Nodo>) -> Box<Nodo> {
    let mut sube = n.izq.take().expect("hay hijo izquierdo");
    n.izq = sube.der.take();
    sube.roja = n.roja;
    n.roja = true;
    sube.der = Some(n);
    sube
}

fn mete(n: Arbol, x: i32) -> Box<Nodo> {
    let Some(mut n) = n else {
        // los nuevos entran en rojo
        return Box::new(Nodo { valor: x, roja: true, izq: None, der: None });
    };
    if x < n.valor {
        n.izq = Some(mete(n.izq.take(), x));
    } else if x > n.valor {
        n.der = Some(mete(n.der.take(), x));
    }
    if es_roja(&n.der) && !es_roja(&n.izq) {
        n = rotar_izquierda(n); // rojo a la derecha
    }
    if n.izq.as_ref().is_some_and(|i| i.roja && es_roja(&i.izq)) {
        n = rotar_derecha(n); // dos rojos seguidos
    }
    if es_roja(&n.izq) && es_roja(&n.der) {
        n.roja = true; // el rojo sube
        for h in [&mut n.izq, &mut n.der].into_iter().flatten() {
            h.roja = false;
        }
    }
    n
}

fn insertar(raiz: Arbol, x: i32) -> Arbol {
    let mut raiz = mete(raiz, x);
    raiz.roja = false; // la raíz, siempre negra
    Some(raiz)
}

fn negros(n: &Arbol) -> i32 {
    // por cualquier camino da lo mismo
    n.as_ref().map_or(0, |n| negros(&n.izq) + i32::from(!n.roja))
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
    raiz = insertar(raiz, 1);
    raiz = insertar(raiz, 2);
    raiz = insertar(raiz, 3);
    raiz = insertar(raiz, 4);
    raiz = insertar(raiz, 5);
    raiz = insertar(raiz, 6);
    raiz = insertar(raiz, 7);
    println!("{}", negros(&raiz));
    println!("{}", en_orden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
