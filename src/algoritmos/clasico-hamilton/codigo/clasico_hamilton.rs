// @mostrar
fn sigue(red: &[Vec<usize>], ruta: &mut Vec<usize>) -> bool {
    let x = ruta[ruta.len() - 1];
    if ruta.len() == red.len() {
        return red[x].contains(&0); // ¿se puede volver al principio?
    }
    for &v in &red[x] {
        if ruta.contains(&v) {
            continue;
        }
        ruta.push(v); // se prueba
        if sigue(red, ruta) {
            return true;
        }
        ruta.pop(); // no era por ahí: se deshace
    }
    false
}

fn vuelta(red: &[Vec<usize>]) -> Vec<usize> {
    let mut ruta = vec![0];
    if sigue(red, &mut ruta) { ruta } else { vec![] }
}
// @fin

fn main() {
    let g = vec![vec![1, 2], vec![0, 2, 3], vec![0, 1, 3, 4], vec![1, 2, 4, 5], vec![2, 3, 5], vec![3, 4]];
    println!("{}", vuelta(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
