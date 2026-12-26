// @mostrar
fn todos_amigos(son: &[Vec<bool>], k: usize) -> Option<Vec<usize>> { // un grupo de k en el que todos se conocen
    (0..1usize << son.len())
        .map(|m| (0..son.len()).filter(|i| m >> i & 1 == 1).collect::<Vec<_>>())
        .find(|g| g.len() == k && g.iter().all(|&a| g.iter().all(|&b| a == b || son[a][b])))
}

fn nadie_se_conoce(son: &[Vec<bool>], k: usize) -> Option<Vec<usize>> { // no se resuelve: se traduce
    let al_reves: Vec<Vec<bool>> = son.iter().map(|fila| fila.iter().map(|x| !x).collect()).collect();
    todos_amigos(&al_reves, k)
}
// @fin

fn main() {
    let mut son = vec![vec![false; 6]; 6];
    for (a, b) in [(0, 1), (0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 5)] {
        son[a][b] = true;
        son[b][a] = true;
    }
    for g in [todos_amigos(&son, 3), nadie_se_conoce(&son, 2)] {
        println!("{}", g.unwrap().iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    }
}
