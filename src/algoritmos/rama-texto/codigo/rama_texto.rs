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

fn escribe(n: &Arbol) -> String {
    match n {
        Some(n) => format!("{} {} {}", n.valor, escribe(&n.izq), escribe(&n.der)),
        None => "-".to_string(), // el hueco también se escribe
    }
}

fn lee<'a>(piezas: &mut impl Iterator<Item = &'a str>) -> Arbol {
    let valor = piezas.next()?.parse().ok()?; // «-» no es un número: hueco
    let izq = lee(piezas); // primero la izquierda, después la derecha
    Some(Box::new(Nodo { valor, izq, der: lee(piezas) }))
}
// @fin

fn main() {
    let texto = escribe(&n(1, n(2, None, None), n(3, n(4, None, None), n(5, None, None))));
    println!("{texto}");
    println!("{}", escribe(&lee(&mut texto.split(' '))));
}
