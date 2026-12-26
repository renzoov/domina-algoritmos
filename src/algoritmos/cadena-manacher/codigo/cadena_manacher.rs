// @mostrar
fn palindromo_mas_largo(texto: &str) -> &str {
    let mut t = vec![b'|']; // con separadores, todos tienen una letra en el centro
    for c in texto.bytes() {
        t.extend([c, b'|']);
    }
    let mut r = vec![0; t.len()]; // r[i]: cuánto crece desde i hacia cada lado
    let (mut centro, mut der, mut m) = (0, 0, 0); // centro y der: el que llega más a la derecha
    for i in 0..t.len() {
        if i < der {
            r[i] = (der - i).min(r[2 * centro - i]); // lo que dice su espejo
        }
        while i > r[i] && i + r[i] + 1 < t.len() && t[i - r[i] - 1] == t[i + r[i] + 1] {
            r[i] += 1;
        }
        if i + r[i] > der {
            (centro, der) = (i, i + r[i]);
        }
        if r[i] > r[m] {
            m = i; // el mejor hasta ahora
        }
    }
    &texto[(m - r[m]) / 2..(m + r[m]) / 2]
}
// @fin

fn main() {
    println!("{}", palindromo_mas_largo("bananas"));
    println!("{}", palindromo_mas_largo("xnoonz"));
}
