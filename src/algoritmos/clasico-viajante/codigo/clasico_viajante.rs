// @mostrar
fn viajante(km: &[Vec<usize>]) -> usize {
    let n = km.len();
    let lejos = usize::MAX / 2;
    let mut mejor = vec![vec![lejos; n]; 1 << n]; // mejor[grupo][a]: visitar el grupo y acabar en a
    mejor[1][0] = 0; // el grupo {0}
    for grupo in 1..1 << n {
        for a in 0..n {
            if mejor[grupo][a] == lejos {
                continue;
            }
            for b in 0..n {
                if grupo >> b & 1 == 1 {
                    continue; // b ya está en el grupo
                }
                let nuevo = grupo | 1 << b;
                mejor[nuevo][b] = mejor[nuevo][b].min(mejor[grupo][a] + km[a][b]);
            }
        }
    }
    (0..n).map(|a| mejor[(1 << n) - 1][a] + km[a][0]).min().unwrap_or(0)
}
// @fin

fn main() {
    let g = vec![vec![0, 18, 14, 25, 14, 11], vec![18, 0, 22, 10, 8, 11], vec![14, 22, 0, 32, 15, 21], vec![25, 10, 32, 0, 18, 15], vec![14, 8, 15, 18, 0, 12], vec![11, 11, 21, 15, 12, 0]];
    println!("{}", viajante(&g));
}
