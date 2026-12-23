// @mostrar
fn empuja(resto: &mut [Vec<usize>], nodo: usize, fin: usize, agua: usize, vistos: &mut [bool]) -> usize {
    if nodo == fin {
        return agua;
    }
    vistos[nodo] = true;
    for v in 0..resto.len() {
        let hueco = resto[nodo][v];
        if hueco == 0 || vistos[v] {
            continue;
        }
        let pasa = empuja(resto, v, fin, agua.min(hueco), vistos);
        if pasa > 0 {
            resto[nodo][v] -= pasa;
            resto[v][nodo] += pasa; // se podrá devolver
            return pasa;
        }
    }
    0
}

fn flujo_maximo(cabe: &[Vec<usize>], inicio: usize, fin: usize) -> usize {
    let mut resto = cabe.to_vec(); // lo que aún cabe en cada sentido
    let mut total = 0;
    loop {
        let mut vistos = vec![false; cabe.len()];
        let pasa = empuja(&mut resto, inicio, fin, usize::MAX, &mut vistos);
        if pasa == 0 {
            return total;
        }
        total += pasa;
    }
}
// @fin

fn main() {
    let g = vec![vec![0, 3, 3, 0], vec![0, 0, 3, 3], vec![0, 0, 0, 3], vec![0, 0, 0, 0]];
    println!("{}", flujo_maximo(&g, 0, 3));
}
