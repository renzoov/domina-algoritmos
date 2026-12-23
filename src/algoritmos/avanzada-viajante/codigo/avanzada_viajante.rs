// @mostrar
fn vuelta(km: &[Vec<usize>]) -> Vec<usize> {
    let n = km.len();
    let todas = (1 << n) - 1; // todos los bits encendidos
    let mut d = vec![vec![usize::MAX / 2; n]; todas + 1]; // d[grupo][a]: acabando en a
    let mut antes = vec![vec![0; n]; todas + 1]; // de qué ciudad se vino
    d[1][0] = 0; // solo la 0
    for g in 1..=todas {
        for a in 0..n {
            for b in 1..n {
                if g >> b & 1 == 1 {
                    continue; // b ya está en el grupo
                }
                let (nuevo, total) = (g | 1 << b, d[g][a] + km[a][b]);
                if total < d[nuevo][b] {
                    d[nuevo][b] = total;
                    antes[nuevo][b] = a;
                }
            }
        }
    }
    let mut a = (1..n).min_by_key(|&c| d[todas][c] + km[c][0]).unwrap(); // la última antes de volver
    let (mut g, mut ruta) = (todas, vec![0]);
    while g > 1 {
        ruta.push(a); // se deshace el camino
        (g, a) = (g ^ 1 << a, antes[g][a]);
    }
    ruta.push(0);
    ruta.reverse();
    ruta
}
// @fin

fn main() {
    let km = vec![vec![0, 4, 9, 7], vec![4, 0, 3, 8], vec![9, 3, 0, 2], vec![7, 8, 2, 0]];
    println!("{}", vuelta(&km).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
