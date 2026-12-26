// @mostrar
fn raiz(jefe: &mut [usize], mut v: usize) -> usize {
    while jefe[v] != v {
        jefe[v] = jefe[jefe[v]]; // de paso, acorta el camino
        v = jefe[v];
    }
    v
}

fn grupos(n: usize, cables: &[(usize, usize)]) -> usize {
    let mut jefe: Vec<usize> = (0..n).collect(); // cada una manda en su grupo
    let mut cuantos = n;
    for &(a, b) in cables {
        let (a, b) = (raiz(&mut jefe, a), raiz(&mut jefe, b));
        if a != b { // une dos grupos distintos
            jefe[a] = b;
            cuantos -= 1;
        }
    }
    cuantos
}

fn mover(n: usize, cables: &[(usize, usize)]) -> Option<usize> {
    (cables.len() + 1 >= n).then(|| grupos(n, cables) - 1)
}
// @fin

fn main() {
    let cables = [(0, 1), (1, 2), (0, 2), (3, 4)];
    println!("{} {}", grupos(5, &cables), mover(5, &cables).unwrap());
}
