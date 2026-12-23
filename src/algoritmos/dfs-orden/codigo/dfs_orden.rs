// @mostrar
fn dfs(red: &[Vec<usize>], inicio: usize) -> Vec<usize> {
    fn baja(red: &[Vec<usize>], nodo: usize, vistos: &mut [bool], orden: &mut Vec<usize>) {
        vistos[nodo] = true;
        orden.push(nodo);
        for &v in &red[nodo] {
            if !vistos[v] {
                baja(red, v, vistos, orden); // hasta el fondo, antes de mirar el siguiente
            }
        }
    }
    let mut orden = vec![];
    baja(red, inicio, &mut vec![false; red.len()], &mut orden);
    orden
}

fn dfs_pila(red: &[Vec<usize>], inicio: usize) -> Vec<usize> {
    let mut orden = vec![];
    let mut vistos = vec![false; red.len()];
    let mut pila = vec![inicio];
    while let Some(nodo) = pila.pop() {
        if vistos[nodo] {
            continue; // pudo entrar varias veces
        }
        vistos[nodo] = true;
        orden.push(nodo);
        // Al revés: el primero queda arriba
        pila.extend(red[nodo].iter().rev().filter(|&&v| !vistos[v]));
    }
    orden
}
// @fin

fn main() {
    let g = vec![vec![2, 4], vec![4, 6], vec![0, 3], vec![2, 4, 5], vec![0, 1, 3], vec![3], vec![1]];
    println!("{}", dfs(&g, 0).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", dfs_pila(&g, 0).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
