// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn minimo(mut n: &Arbol) -> i32 {
    let mut mejor = -1; // -1: árbol vacío
    while let Some(nodo) = n {
        mejor = nodo.valor;
        n = &nodo.izq;
    }
    mejor
}

fn sucesor(mut n: &Arbol, x: i32) -> i32 {
    let mut mejor = -1; // -1: no hay ninguno mayor
    while let Some(nodo) = n {
        if nodo.valor > x {
            mejor = nodo.valor; // sirve; ¿habrá uno más cercano?
            n = &nodo.izq;
        } else {
            n = &nodo.der;
        }
    }
    mejor
}

fn predecesor(mut n: &Arbol, x: i32) -> i32 {
    let mut mejor = -1;
    while let Some(nodo) = n {
        if nodo.valor < x {
            mejor = nodo.valor;
            n = &nodo.der;
        } else {
            n = &nodo.izq;
        }
    }
    mejor
}
// @fin

fn nodo(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

fn main() {
    let raiz: Arbol = nodo(8, nodo(3, nodo(1, None, None), nodo(6, nodo(4, None, None), nodo(7, None, None))), nodo(10, None, nodo(14, nodo(13, None, None), None)));
    println!("{}", minimo(&raiz));
    println!("{}", sucesor(&raiz, 8));
    println!("{}", predecesor(&raiz, 8));
}
