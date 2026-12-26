// @mostrar
fn comparaciones(lista: &[i32], al_azar: bool) -> u32 {
    let mut xs = lista.to_vec();
    let (mut semilla, mut cuenta) = (2026usize, 0);
    let mut pendientes = vec![(0, xs.len())]; // una pila en vez de recursión; b no se incluye
    while let Some((a, b)) = pendientes.pop() {
        if b - a < 2 {
            continue;
        }
        if al_azar {
            semilla = semilla * 48271 % 2147483647;
            xs.swap(a + semilla % (b - a), b - 1); // cualquiera del tramo, al final
        }
        let mut corte = a;
        for i in a..b - 1 {
            cuenta += 1;
            if xs[i] < xs[b - 1] {
                xs.swap(i, corte);
                corte += 1;
            }
        }
        xs.swap(corte, b - 1);
        pendientes.push((a, corte));
        pendientes.push((corte + 1, b));
    }
    cuenta
}
// @fin

fn main() {
    let xs: Vec<i32> = (0..1000).collect();
    println!("{} {}", comparaciones(&xs, false), comparaciones(&xs, true));
}
