// @mostrar
fn comparar(a: &str, b: &str) -> i32 {
    let (a, b) = (a.as_bytes(), b.as_bytes());
    let corto = a.len().min(b.len());
    for i in 0..corto {
        if a[i] != b[i] {
            return if a[i] < b[i] { -1 } else { 1 };
        }
    }
    if a.len() == b.len() {
        return 0;
    }
    if a.len() < b.len() { -1 } else { 1 }
}
// @fin

fn main() {
    println!("{} {} {} {}", comparar("casa", "casco"), comparar("soldado", "sol"), comparar("luz", "luz"), comparar("10", "9"));
}
