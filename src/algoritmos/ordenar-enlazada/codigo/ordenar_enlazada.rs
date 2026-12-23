// @mostrar
type Lista = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    sig: Lista,
}

// Aquí se corta contando n nodos: en Rust es más simple que lento y rápido
fn ordenar(mut lista: Lista, n: usize) -> Lista {
    if n < 2 {
        return lista;
    }
    let mut corte = &mut lista;
    for _ in 0..n / 2 {
        corte = &mut corte.as_mut().unwrap().sig;
    }
    let b = corte.take(); // se corta en dos
    mezclar(ordenar(lista, n / 2), ordenar(b, n - n / 2))
}

fn mezclar(mut a: Lista, mut b: Lista) -> Lista {
    let mut inicio: Lista = None;
    let mut fin = &mut inicio;
    while let (Some(x), Some(y)) = (&a, &b) {
        let de = if x.valor <= y.valor { &mut a } else { &mut b };
        let mut nodo = de.take().unwrap();
        *de = nodo.sig.take();
        fin = &mut fin.insert(nodo).sig;
    }
    *fin = a.or(b); // el resto se engancha entero
    inicio
}
// @fin

fn main() {
    let mut lista: Lista = None;
    for valor in [2, 3, 1, 4] {
        lista = Some(Box::new(Nodo { valor, sig: lista }));
    }
    let mut n = &ordenar(lista, 4);
    let mut sale = vec![];
    while let Some(nodo) = n {
        sale.push(nodo.valor.to_string());
        n = &nodo.sig;
    }
    println!("{}", sale.join(" "));
}
