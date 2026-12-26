// @mostrar
fn ganancia(precios: &[i32]) -> i32 {
    const NUNCA: i32 = i32::MIN / 2; // la mitad: sumarle o restarle un precio no se desborda
    let (mut tengo, mut vendo, mut libre) = (NUNCA, NUNCA, 0);
    for &p in precios {
        (tengo, vendo, libre) = (
            tengo.max(libre - p), // la tenía, o la compro hoy
            tengo + p,            // la vendo hoy
            libre.max(vendo),     // sigo sin nada, o descanso tras vender ayer
        );
    }
    vendo.max(libre)
}
// @fin

fn main() {
    println!("{}", ganancia(&[3, 5, 1, 4, 6, 2, 7]));
}
