// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn solo_hijos(n: &Arbol) -> bool {
    // ¡mal!: solo mira a los hijos
    let Some(n) = n else { return true };
    if n.izq.as_ref().is_some_and(|i| i.valor >= n.valor) {
        return false;
    }
    if n.der.as_ref().is_some_and(|d| d.valor <= n.valor) {
        return false;
    }
    solo_hijos(&n.izq) && solo_hijos(&n.der)
}

fn valido(n: &Arbol) -> bool {
    entre(n, i64::MIN, i64::MAX)
}

fn entre(n: &Arbol, menor: i64, mayor: i64) -> bool {
    let Some(n) = n else { return true };
    let v = i64::from(n.valor);
    menor < v && v < mayor && entre(&n.izq, menor, v) && entre(&n.der, v, mayor)
}
// @fin

fn nodo(valor: i32, izq: Arbol, der: Arbol) -> Arbol {
    Some(Box::new(Nodo { valor, izq, der }))
}

fn main() {
    let raiz: Arbol = nodo(8, nodo(3, nodo(1, None, None), nodo(9, None, None)), nodo(10, None, nodo(14, None, None)));
    println!("{}", if solo_hijos(&raiz) { "si" } else { "no" });
    println!("{}", if valido(&raiz) { "si" } else { "no" });
}
