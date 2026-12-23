// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn borrar(n: Arbol, x: i32) -> Arbol {
    let mut n = n?; // si es None, no estaba
    if x < n.valor {
        n.izq = borrar(n.izq.take(), x);
    } else if x > n.valor {
        n.der = borrar(n.der.take(), x);
    } else if n.izq.is_none() {
        return n.der; // cero hijos, o solo el derecho
    } else if n.der.is_none() {
        return n.izq; // solo el izquierdo
    } else {
        // dos: sube el menor de la derecha
        let mut menor = n.der.as_ref()?;
        while let Some(m) = &menor.izq {
            menor = m;
        }
        n.valor = menor.valor;
        n.der = borrar(n.der.take(), n.valor);
    }
    Some(n)
}

fn en_orden(n: &Arbol) -> Vec<i32> {
    match n {
        None => vec![],
        Some(n) => [en_orden(&n.izq), vec![n.valor], en_orden(&n.der)].concat(),
    }
}
// @fin

fn nodo(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

fn main() {
    let mut raiz: Arbol = nodo(8, nodo(3, nodo(1, None, None), nodo(6, nodo(4, None, None), nodo(7, None, None))), nodo(10, None, nodo(14, nodo(13, None, None), None)));
    raiz = borrar(raiz, 4);
    println!("{}", en_orden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    raiz = borrar(raiz, 10);
    println!("{}", en_orden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    raiz = borrar(raiz, 3);
    println!("{}", en_orden(&raiz).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
