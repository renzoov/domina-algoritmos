struct Nodo {
    valor: i32,
    siguiente: Option<Box<Nodo>>,
}

// @mostrar
fn invertir(inicio: Option<Box<Nodo>>) -> Option<Box<Nodo>> {
    let mut previo = None;
    let mut resto = inicio;
    while let Some(mut nodo) = resto {
        resto = nodo.siguiente.take(); // guarda el próximo y suelta la flecha
        nodo.siguiente = previo;
        previo = Some(nodo);
    }
    previo
}
// @fin

fn main() {
    let mut lista = None;
    for valor in [5, 9, 3, 7] {
        lista = Some(Box::new(Nodo { valor, siguiente: lista }));
    }
    let mut nodo = &invertir(lista);
    while let Some(n) = nodo {
        println!("{}", n.valor);
        nodo = &n.siguiente;
    }
}
