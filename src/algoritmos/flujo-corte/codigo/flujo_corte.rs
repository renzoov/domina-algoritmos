// @mostrar
fn empuja(resto: &mut [Vec<usize>], nodo: usize, fin: usize, vistos: &mut [bool]) -> bool {
    vistos[nodo] = true; // manda un litro, si hay camino
    if nodo == fin {
        return true;
    }
    for v in 0..resto.len() {
        if resto[nodo][v] > 0 && !vistos[v] && empuja(resto, v, fin, vistos) {
            resto[nodo][v] -= 1;
            resto[v][nodo] += 1;
            return true;
        }
    }
    false
}

fn corte(cabe: &[Vec<usize>], inicio: usize, fin: usize) -> Vec<String> {
    let n = cabe.len();
    let mut resto = cabe.to_vec();
    let mut lado = vec![false; n];
    while empuja(&mut resto, inicio, fin, &mut lado) {
        lado = vec![false; n];
    }
    let mut cortadas = vec![]; // en lado quedan los nodos a los que aún se llega
    for a in 0..n {
        for b in 0..n {
            if cabe[a][b] > 0 && lado[a] && !lado[b] {
                cortadas.push(format!("{a}-{b}"));
            }
        }
    }
    cortadas
}
// @fin

fn main() {
    let g = vec![vec![0, 9, 6, 0, 0, 0], vec![0, 0, 3, 5, 0, 0], vec![0, 0, 0, 0, 8, 0], vec![0, 0, 0, 0, 0, 7], vec![0, 0, 0, 2, 0, 7], vec![0, 0, 0, 0, 0, 0]];
    println!("{}", corte(&g, 0, 5).join(" "));
}
