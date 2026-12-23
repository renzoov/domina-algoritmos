// @mostrar
use std::collections::VecDeque;

fn termina(red: &[Vec<usize>], dura: &[u32]) -> Vec<u32> {
    let mut faltan = vec![0; red.len()];
    for &v in red.iter().flatten() {
        faltan[v] += 1;
    }
    let mut fin = dura.to_vec(); // si no espera a nadie, acaba en lo que dura
    let mut cola: VecDeque<usize> = (0..red.len()).filter(|&n| faltan[n] == 0).collect();
    while let Some(nodo) = cola.pop_front() {
        for &v in &red[nodo] {
            fin[v] = fin[v].max(fin[nodo] + dura[v]); // espera al más tardío
            faltan[v] -= 1;
            if faltan[v] == 0 {
                cola.push_back(v);
            }
        }
    }
    fin
}
// @fin

fn main() {
    let g = vec![vec![2], vec![2, 3], vec![4], vec![4], vec![5], vec![]];
    let d = [3, 2, 4, 1, 2, 5];
    println!("{}", termina(&g, &d).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
