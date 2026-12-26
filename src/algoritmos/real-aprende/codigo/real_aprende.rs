// @mostrar
fn aprende(xs: &[f64], ys: &[f64], pasos: u32, ritmo: f64) -> (f64, f64) {
    let (mut w, mut b) = (0.0, 0.0); // empieza sin saber nada
    let n = xs.len() as f64;
    for _ in 0..pasos {
        let errores: Vec<f64> = xs.iter().zip(ys).map(|(x, y)| w * x + b - y).collect(); // cuánto se pasa en cada uno
        let baja_w = 2.0 * errores.iter().zip(xs).map(|(e, x)| e * x).sum::<f64>() / n;
        let baja_b = 2.0 * errores.iter().sum::<f64>() / n;
        w -= ritmo * baja_w; // un paso cuesta abajo
        b -= ritmo * baja_b;
    }
    (w, b)
}
// @fin

fn main() {
    for pasos in [10, 1000] {
        let (w, b) = aprende(&[1.0, 2.0, 3.0, 4.0], &[3.0, 5.0, 7.0, 9.0], pasos, 0.05);
        println!("{} {}", (w * 100.0).round(), (b * 100.0).round());
    }
}
