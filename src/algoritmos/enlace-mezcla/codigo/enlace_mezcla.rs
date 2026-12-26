// @mostrar
type Lista = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    sig: Lista,
}

fn mezclar(a: Lista, b: Lista) -> Lista {
    match (a, b) {
        (Some(mut a), Some(mut b)) => {
            if b.valor < a.valor {
                (a, b) = (b, a); // el menor de los dos, siempre en a
            }
            a.sig = mezclar(a.sig.take(), Some(b)); // detrás va el resto, ya mezclado
            Some(a)
        }
        (a, b) => a.or(b), // lo que quede, entero
    }
}
// @fin

fn main() {
    let lista = |xs: &[i32]| xs.iter().rev().fold(None, |sig, &valor| Some(Box::new(Nodo { valor, sig })));
    let (todo, mut sale) = (mezclar(lista(&[1, 4, 6]), lista(&[2, 3, 7])), vec![]);
    let mut n = &todo;
    while let Some(x) = n {
        sale.push(x.valor.to_string());
        n = &x.sig;
    }
    println!("{}", sale.join(" "));
}
