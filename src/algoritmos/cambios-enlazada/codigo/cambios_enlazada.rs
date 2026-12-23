// @mostrar
struct Nodo {
    valor: i32,
    siguiente: Option<Box<Nodo>>,
}

fn insertar_despues(nodo: &mut Nodo, valor: i32) {
    let siguiente = nodo.siguiente.take();
    nodo.siguiente = Some(Box::new(Nodo { valor, siguiente }));
}

fn borrar(inicio: &mut Option<Box<Nodo>>, valor: i32) {
    // «flecha» es la que llega al nodo que miramos: la de inicio o la de otro nodo
    let mut flecha = inicio;
    while flecha.as_ref().is_some_and(|n| n.valor != valor) {
        flecha = &mut flecha.as_mut().unwrap().siguiente;
    }
    if let Some(nodo) = flecha.take() {
        *flecha = nodo.siguiente;
    }
}
// @fin

fn main() {
    let nueve = Some(Box::new(Nodo { valor: 9, siguiente: None }));
    let tres = Some(Box::new(Nodo { valor: 3, siguiente: nueve }));
    let mut inicio = Some(Box::new(Nodo { valor: 7, siguiente: tres }));
    insertar_despues(inicio.as_mut().unwrap().siguiente.as_mut().unwrap(), 5);
    borrar(&mut inicio, 7);
    let mut nodo = &inicio;
    while let Some(n) = nodo {
        println!("{}", n.valor);
        nodo = &n.siguiente;
    }
}
