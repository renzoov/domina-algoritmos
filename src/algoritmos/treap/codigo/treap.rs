// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    prio: i32,
    izq: Arbol,
    der: Arbol,
}

fn rotar_derecha(mut n: Box<Nodo>) -> Box<Nodo> {
    let mut sube = n.izq.take().expect("hay hijo izquierdo");
    n.izq = sube.der.take();
    sube.der = Some(n);
    sube
}

fn rotar_izquierda(mut n: Box<Nodo>) -> Box<Nodo> {
    let mut sube = n.der.take().expect("hay hijo derecho");
    n.der = sube.izq.take();
    sube.izq = Some(n);
    sube
}

fn prio(n: &Arbol) -> i32 {
    n.as_ref().map_or(-1, |n| n.prio)
}

fn insertar(n: Arbol, x: i32) -> Arbol {
    let Some(mut n) = n else {
        // Aquí iría un número al azar. Con esta cuenta sale siempre lo mismo
        let prio = x * 40503 % 65536;
        return Some(Box::new(Nodo { valor: x, prio, izq: None, der: None }));
    };
    if x < n.valor {
        n.izq = insertar(n.izq.take(), x);
        if prio(&n.izq) > n.prio {
            return Some(rotar_derecha(n)); // el hijo manda más: sube
        }
    } else if x > n.valor {
        n.der = insertar(n.der.take(), x);
        if prio(&n.der) > n.prio {
            return Some(rotar_izquierda(n));
        }
    }
    Some(n)
}

fn altura(n: &Arbol) -> i32 {
    n.as_ref().map_or(-1, |n| 1 + altura(&n.izq).max(altura(&n.der)))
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
    println!("{}", altura(&raiz));
    println!("{}", en_orden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
