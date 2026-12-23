// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    alto: i32, // se guarda para no recalcularla
    izq: Arbol,
    der: Arbol,
}

fn alto(n: &Arbol) -> i32 {
    n.as_ref().map_or(-1, |n| n.alto)
}

fn medir(n: &mut Nodo) {
    n.alto = 1 + alto(&n.izq).max(alto(&n.der));
}

fn rotar_derecha(mut n: Box<Nodo>) -> Box<Nodo> {
    let mut sube = n.izq.take().expect("hay hijo izquierdo");
    n.izq = sube.der.take();
    medir(&mut n); // primero el que baja
    sube.der = Some(n);
    medir(&mut sube);
    sube
}

fn rotar_izquierda(mut n: Box<Nodo>) -> Box<Nodo> {
    let mut sube = n.der.take().expect("hay hijo derecho");
    n.der = sube.izq.take();
    medir(&mut n);
    sube.izq = Some(n);
    medir(&mut sube);
    sube
}

fn equilibrar(mut n: Box<Nodo>) -> Box<Nodo> {
    medir(&mut n);
    let resta = alto(&n.izq) - alto(&n.der);
    if resta > 1 {
        // pesa a la izquierda; si es un zigzag, primero se endereza
        n.izq = n.izq.take().map(|h| if alto(&h.izq) < alto(&h.der) { rotar_izquierda(h) } else { h });
        return rotar_derecha(n);
    }
    if resta < -1 {
        // pesa a la derecha
        n.der = n.der.take().map(|h| if alto(&h.der) < alto(&h.izq) { rotar_derecha(h) } else { h });
        return rotar_izquierda(n);
    }
    n
}

fn insertar(n: Arbol, x: i32) -> Arbol {
    let Some(mut n) = n else {
        return Some(Box::new(Nodo { valor: x, alto: 0, izq: None, der: None }));
    };
    if x < n.valor {
        n.izq = insertar(n.izq.take(), x);
    } else if x > n.valor {
        n.der = insertar(n.der.take(), x);
    }
    Some(equilibrar(n)) // lo único nuevo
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
    println!("{}", alto(&raiz));
    println!("{}", en_orden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
