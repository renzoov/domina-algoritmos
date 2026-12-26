// @mostrar
use std::collections::HashMap;

const NADA: u32 = 1_000_000_000;

fn prepara(n: usize, calles: &[(usize, usize, u32)]) -> Vec<Vec<u32>> { // una vez, con calma
    let mut d = vec![vec![NADA; n]; n];
    for &(a, b, km) in calles {
        d[a][b] = km;
        d[b][a] = km;
    }
    for v in 0..n { // quita los cruces, del menos al más importante
        for a in v + 1..n {
            for b in v + 1..n {
                d[a][b] = d[a][b].min(d[a][v] + d[v][b]); // y deja un atajo
            }
        }
    }
    d
}

fn sube(d: &[Vec<u32>], desde: usize) -> HashMap<usize, u32> { // siempre a cruces más importantes
    let mut km = HashMap::from([(desde, 0)]);
    for v in desde..d.len() {
        let Some(&van) = km.get(&v) else { continue };
        for w in v + 1..d.len() {
            if d[v][w] < NADA {
                let mejor = km.entry(w).or_insert(NADA);
                *mejor = (*mejor).min(van + d[v][w]);
            }
        }
    }
    km
}
// @fin

fn main() {
    let d = prepara(10, &[(0, 5, 2), (5, 1, 3), (1, 7, 2), (7, 2, 4), (2, 8, 1), (8, 3, 3),
        (3, 6, 2), (6, 4, 1), (5, 6, 9), (4, 9, 2), (9, 0, 5), (7, 8, 4)]);
    let (a, b) = (sube(&d, 0), sube(&d, 3));
    println!("{}", a.iter().filter_map(|(v, km)| b.get(v).map(|x| x + km)).min().unwrap()); // el mejor encuentro
    println!("{} {}", a.len(), b.len());
}
