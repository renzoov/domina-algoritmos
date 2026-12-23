// @mostrar
fn cercanos(puntos: &[Vec<usize>]) -> usize {
    let n = puntos.len(); // vienen ordenados por x
    if n < 2 {
        return usize::MAX;
    }
    let linea = puntos[n / 2][0];
    let mut mejor = cercanos(&puntos[..n / 2]).min(cercanos(&puntos[n / 2..]));
    let mut franja: Vec<_> = puntos.iter().filter(|p| p[0].abs_diff(linea).pow(2) < mejor).collect();
    franja.sort_by_key(|p| p[1]); // de arriba abajo
    for (i, a) in franja.iter().enumerate() {
        for b in &franja[i + 1..] {
            let dy = (b[1] - a[1]).pow(2);
            if dy >= mejor {
                break; // los siguientes están aún más lejos
            }
            mejor = mejor.min(a[0].abs_diff(b[0]).pow(2) + dy);
        }
    }
    mejor
}
// @fin

fn main() {
    let p = vec![vec![2, 3], vec![5, 14], vec![8, 7], vec![13, 12], vec![18, 4], vec![22, 10], vec![25, 11], vec![29, 3], vec![33, 14], vec![38, 6]];
    println!("{}", cercanos(&p));
}
