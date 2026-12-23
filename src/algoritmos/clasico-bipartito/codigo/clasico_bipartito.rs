// @mostrar
fn equipos(red: &[Vec<usize>]) -> Vec<i32> {
    let mut lado = vec![-1; red.len()];
    for inicio in 0..red.len() {
        if lado[inicio] != -1 {
            continue; // por si hay varios trozos
        }
        lado[inicio] = 0;
        let mut cola = std::collections::VecDeque::from([inicio]);
        while let Some(x) = cola.pop_front() {
            for &v in &red[x] {
                if lado[v] == -1 {
                    lado[v] = 1 - lado[x]; // el equipo contrario
                    cola.push_back(v);
                } else if lado[v] == lado[x] {
                    return vec![]; // dos vecinos en el mismo equipo
                }
            }
        }
    }
    lado
}
// @fin

fn main() {
    let g = vec![vec![1, 3], vec![0, 2, 4], vec![1, 5], vec![0, 4], vec![1, 3, 5], vec![2, 4]];
    println!("{}", equipos(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
