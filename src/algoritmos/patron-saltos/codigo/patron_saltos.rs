// @mostrar
fn buscar(texto: &str, patron: &str) -> Option<usize> {
    let (t, p) = (texto.as_bytes(), patron.as_bytes());
    let (n, m) = (t.len(), p.len());
    let mut salto = [m; 256]; // si no está en el patrón, se salta entero
    for i in 0..m - 1 {
        salto[p[i] as usize] = m - 1 - i; // si se repite, vale la de más a la derecha
    }
    let mut i = 0;
    while i + m <= n {
        let iguales = (0..m).rev().take_while(|&j| t[i + j] == p[j]).count(); // de derecha a izquierda
        if iguales == m {
            return Some(i);
        }
        i += salto[t[i + m - 1] as usize]; // según la última letra de la ventana
    }
    None
}
// @fin

fn main() {
    println!("{}", buscar("UN GATO Y UN PERRO", "PERRO").unwrap());
}
