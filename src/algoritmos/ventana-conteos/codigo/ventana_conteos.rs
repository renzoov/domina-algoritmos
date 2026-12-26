// @mostrar
fn trozo_con<'a>(t: &'a str, letras: &str) -> &'a str {
    let mut debe = [0i32; 256]; // cuántas faltan; negativo: sobran
    for c in letras.bytes() {
        debe[c as usize] += 1;
    }
    let (b, mut faltan, mut izq, mut mejor) = (t.as_bytes(), letras.len(), 0, "");
    for der in 0..b.len() {
        if debe[b[der] as usize] > 0 {
            faltan -= 1; // esta hacía falta
        }
        debe[b[der] as usize] -= 1;
        while faltan == 0 { // están todas
            if mejor.is_empty() || der + 1 - izq < mejor.len() {
                mejor = &t[izq..=der];
            }
            debe[b[izq] as usize] += 1; // sale la de la izquierda
            if debe[b[izq] as usize] > 0 {
                faltan += 1; // y vuelve a faltar
            }
            izq += 1;
        }
    }
    mejor
}
// @fin

fn main() {
    println!("{}", trozo_con("xaybzcab", "abc"));
}
