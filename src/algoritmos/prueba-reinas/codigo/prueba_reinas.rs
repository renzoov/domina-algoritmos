// @mostrar
fn reinas(n: usize) -> Vec<usize> {
    let mut columnas = vec![]; // columnas[f] = dónde está la reina de la fila f
    poner(n, &mut columnas);
    columnas
}

fn poner(n: usize, columnas: &mut Vec<usize>) -> bool {
    let f = columnas.len();
    if f == n {
        return true; // todas puestas
    }
    for c in 0..n {
        let libre = columnas.iter().enumerate().all(|(g, &q)| q != c && q.abs_diff(c) != f - g);
        if !libre {
            continue;
        }
        columnas.push(c); // elegir
        if poner(n, columnas) {
            return true; // seguir
        }
        columnas.pop(); // deshacer
    }
    false // en esta fila no cabe
}
// @fin

fn main() {
    println!("{}", reinas(4).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", reinas(8).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
