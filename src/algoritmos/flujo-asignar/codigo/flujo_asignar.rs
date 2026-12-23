// @mostrar
fn asigna(costo: &[Vec<usize>]) -> Vec<usize> {
    let n = costo.len();
    let precio = |p: usize, t: usize| costo[p][t] as i64;
    let mut dueno: Vec<Option<usize>> = vec![None; n];
    for nueva in 0..n {
        // llega una persona: lo que sube el total si se ocupa cada tarea
        let mut sube: Vec<i64> = (0..n).map(|t| precio(nueva, t)).collect();
        let mut viene = vec![None; n];
        let mut cambia = true;
        while cambia {
            cambia = false; // Bellman-Ford
            for t in 0..n {
                let Some(p) = dueno[t] else { continue };
                for u in 0..n {
                    let total = sube[t] - precio(p, t) + precio(p, u); // p deja la t y pasa a la u
                    if total < sube[u] {
                        (sube[u], viene[u], cambia) = (total, Some(t), true);
                    }
                }
            }
        }
        let libres = (0..n).filter(|&u| dueno[u].is_none());
        let mut t = libres.min_by_key(|&u| sube[u]).unwrap(); // la libre que menos sube
        while let Some(antes) = viene[t] {
            dueno[t] = dueno[antes]; // se hacen los cambios
            t = antes;
        }
        dueno[t] = Some(nueva);
    }
    dueno.into_iter().flatten().collect()
}
// @fin

fn main() {
    let g = vec![vec![1, 2, 6], vec![2, 6, 7], vec![5, 4, 6]];
    println!("{}", asigna(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
