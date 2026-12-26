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

fn desde_la_derecha(raiz: &Arbol) -> Vec<i32> {
    let mut nivel: Vec<&Nodo> = raiz.as_deref().into_iter().collect();
    let mut sale = vec![];
    while let Some(ultimo) = nivel.last() {
        sale.push(ultimo.valor); // el último del nivel tapa a los demás
        nivel = nivel.iter().flat_map(|n| [&n.izq, &n.der]).filter_map(|h| h.as_deref()).collect();
    }
    sale
}
// @fin

fn main() {
    let sale = desde_la_derecha(&n(1, n(2, None, n(5, n(6, None, None), None)), n(3, None, None)));
    println!("{}", sale.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
