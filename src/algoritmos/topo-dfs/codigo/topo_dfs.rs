// @mostrar
fn orden(red: &[Vec<usize>]) -> Vec<usize> {
    fn baja(red: &[Vec<usize>], nodo: usize, vistos: &mut [bool], sale: &mut Vec<usize>) {
        vistos[nodo] = true;
        for &v in &red[nodo] {
            if !vistos[v] {
                baja(red, v, vistos, sale);
            }
        }
        sale.push(nodo); // al salir: todo lo que va después ya está
    }
    let mut vistos = vec![false; red.len()];
    let mut sale = vec![];
    for n in 0..red.len() {
        if !vistos[n] {
            baja(red, n, &mut vistos, &mut sale);
        }
    }
    sale.reverse(); // se da la vuelta una sola vez
    sale
}
// @fin

fn main() {
    let g = vec![vec![2], vec![2, 3], vec![4], vec![4], vec![5], vec![]];
    println!("{}", orden(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
