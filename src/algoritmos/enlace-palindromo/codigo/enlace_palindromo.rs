// @mostrar
struct Nodo {
    valor: i32,
    sig: Option<Box<Nodo>>,
}

fn es_palindromo(mut inicio: Option<Box<Nodo>>) -> bool {
    let (mut n, mut nodo) = (0, &inicio);
    while let Some(x) = nodo { // 1. con Box no hay dos marcadores: se cuenta
        n += 1;
        nodo = &x.sig;
    }
    let mut corte = &mut inicio;
    for _ in 0..n / 2 {
        corte = &mut corte.as_mut().unwrap().sig;
    }
    let (mut resto, mut previo) = (corte.take(), None);
    while let Some(mut x) = resto { // 2. la segunda mitad, al revés
        resto = x.sig.take();
        x.sig = previo;
        previo = Some(x);
    }
    let (mut a, mut b) = (&inicio, &previo);
    while let (Some(x), Some(y)) = (a, b) { // 3. se comparan las dos mitades
        if x.valor != y.valor {
            return false;
        }
        (a, b) = (&x.sig, &y.sig);
    }
    true
}
// @fin

fn main() {
    let lista = |xs: &[i32]| xs.iter().rev().fold(None, |sig, &valor| Some(Box::new(Nodo { valor, sig })));
    let texto = |b| if b { "si" } else { "no" };
    println!("{} {}", texto(es_palindromo(lista(&[1, 2, 3, 2, 1]))), texto(es_palindromo(lista(&[1, 2, 3]))));
}
