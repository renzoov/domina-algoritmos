use std::collections::HashMap;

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

fn baja(n: &Arbol, mut suma: i32, k: i32, vistas: &mut HashMap<i32, usize>) -> usize {
    let Some(n) = n else { return 0 };
    suma += n.valor;
    let mut cuantos = *vistas.get(&(suma - k)).unwrap_or(&0); // caminos que acaban en n
    *vistas.entry(suma).or_default() += 1;
    cuantos += baja(&n.izq, suma, k, vistas) + baja(&n.der, suma, k, vistas);
    *vistas.get_mut(&suma).unwrap() -= 1; // al salir, se borra la huella
    cuantos
}

fn caminos(raiz: &Arbol, k: i32) -> usize {
    baja(raiz, 0, k, &mut HashMap::from([(0, 1)])) // sumas desde la raíz, solo de esta rama
}
// @fin

fn main() {
    println!("{}", caminos(&n(10, n(5, n(3, n(3, None, None), n(-2, None, None)), n(2, None, n(1, None, None))), n(-3, None, n(11, None, None))), 8));
}
