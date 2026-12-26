// @mostrar
struct Nodo {
    valor: i32,
    sig: Option<Box<Nodo>>,
}

fn por_tramos(mut inicio: Option<Box<Nodo>>, k: usize) -> Option<Box<Nodo>> {
    let mut nodo = &inicio;
    for _ in 0..k { // ¿quedan k nodos?
        match nodo {
            Some(x) => nodo = &x.sig,
            None => return inicio, // no: el resto se queda igual
        }
    }
    let mut previo = None;
    for _ in 0..k { // se gira el tramo
        let mut x = inicio.take().unwrap();
        inicio = x.sig.take();
        x.sig = previo;
        previo = Some(x);
    }
    let mut fin = &mut previo;
    while fin.is_some() {
        fin = &mut fin.as_mut().unwrap().sig;
    }
    *fin = por_tramos(inicio, k); // detrás va el resto, ya girado
    previo
}
// @fin

fn main() {
    let lista = (1..=8).rev().fold(None, |sig, valor| Some(Box::new(Nodo { valor, sig })));
    let (girada, mut sale) = (por_tramos(lista, 3), vec![]);
    let mut n = &girada;
    while let Some(x) = n {
        sale.push(x.valor.to_string());
        n = &x.sig;
    }
    println!("{}", sale.join(" "));
}
