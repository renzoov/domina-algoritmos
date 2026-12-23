// @mostrar
fn extremos(xs: &[i32], desde: usize, hasta: usize) -> [i32; 2] {
    if desde == hasta {
        return [xs[desde], xs[desde]]; // un solo número: respuesta inmediata
    }
    let medio = (desde + hasta) / 2; // 1. partir
    let a = extremos(xs, desde, medio); // 2. resolver cada mitad
    let b = extremos(xs, medio + 1, hasta);
    [a[0].min(b[0]), a[1].max(b[1])] // 3. juntar
}
// @fin

fn main() {
    let xs = [7, 2, 9, 4, 1, 8, 6, 3];
    println!("{}", extremos(&xs, 0, 7).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
