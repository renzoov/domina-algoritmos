// @mostrar
fn sigue(mut n: u32) -> u32 { // la «flecha» de n
    let mut s = 0;
    while n > 0 {
        s += (n % 10) * (n % 10);
        n /= 10;
    }
    s
}

fn llega_a_uno(n: u32) -> bool {
    let (mut lento, mut rapido) = (n, n);
    loop {
        lento = sigue(lento);
        rapido = sigue(sigue(rapido));
        if lento == rapido { // siempre acaban en un ciclo
            return lento == 1; // el del 1 se señala a sí mismo
        }
    }
}
// @fin

fn main() {
    let texto = |b| if b { "si" } else { "no" };
    println!("{} {}", texto(llega_a_uno(19)), texto(llega_a_uno(4)));
}
