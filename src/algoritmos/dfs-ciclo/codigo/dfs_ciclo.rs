// @mostrar
#[derive(Clone, Copy, PartialEq)]
enum Estado {
    Nuevo,
    EnMarcha,
    Terminado,
}

fn hay_ciclo(red: &[Vec<usize>]) -> bool {
    fn baja(red: &[Vec<usize>], nodo: usize, estado: &mut [Estado]) -> bool {
        estado[nodo] = Estado::EnMarcha;
        for &v in &red[nodo] {
            if estado[v] == Estado::EnMarcha {
                return true; // está en el camino que nos trajo aquí
            }
            if estado[v] == Estado::Nuevo && baja(red, v, estado) {
                return true;
            }
        }
        estado[nodo] = Estado::Terminado;
        false
    }
    let mut estado = vec![Estado::Nuevo; red.len()];
    (0..red.len()).any(|n| estado[n] == Estado::Nuevo && baja(red, n, &mut estado))
}
// @fin

fn main() {
    let g = vec![vec![1], vec![2, 3], vec![4], vec![4], vec![1]];
    let h = vec![vec![1], vec![2, 3], vec![4], vec![4], vec![]];
    println!("{}", if hay_ciclo(&g) { "si" } else { "no" });
    println!("{}", if hay_ciclo(&h) { "si" } else { "no" });
}
