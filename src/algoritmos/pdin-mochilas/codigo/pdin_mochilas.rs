// @mostrar
fn vacia(meta: usize) -> Vec<u64> {
    let mut d = vec![0; meta + 1];
    d[0] = 1;
    d
}

fn una_vez(xs: &[usize], meta: usize) -> u64 {
    let mut d = vacia(meta);
    for &x in xs {
        for s in (x..=meta).rev() { // de mayor a menor: cada x se usa una vez
            d[s] += d[s - x];
        }
    }
    d[meta]
}

fn sin_limite(xs: &[usize], meta: usize) -> u64 {
    let mut d = vacia(meta);
    for &x in xs {
        for s in x..=meta { // de menor a mayor: x se puede repetir
            d[s] += d[s - x];
        }
    }
    d[meta]
}

fn con_orden(xs: &[usize], meta: usize) -> u64 {
    let mut d = vacia(meta);
    for s in 1..=meta { // las sumas, por fuera
        for &x in xs.iter().filter(|&&x| x <= s) {
            d[s] += d[s - x]; // cualquiera puede ser el último
        }
    }
    d[meta]
}
// @fin

fn main() {
    let xs = [1, 2, 3];
    println!("{} {} {}", una_vez(&xs, 4), sin_limite(&xs, 4), con_orden(&xs, 4));
}
