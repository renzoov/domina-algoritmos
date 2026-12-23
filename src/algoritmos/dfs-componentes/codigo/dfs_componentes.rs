// @mostrar
fn componentes(red: &[Vec<usize>]) -> Vec<i32> {
    let mut grupo = vec![-1; red.len()]; // -1: todavía sin grupo
    let mut k = 0;
    for inicio in 0..red.len() {
        if grupo[inicio] != -1 {
            continue; // ya lo alcanzó otro
        }
        grupo[inicio] = k;
        let mut pila = vec![inicio];
        while let Some(nodo) = pila.pop() {
            for &v in &red[nodo] {
                if grupo[v] == -1 {
                    grupo[v] = k; // todo lo que se alcanza es del grupo k
                    pila.push(v);
                }
            }
        }
        k += 1;
    }
    grupo
}
// @fin

fn main() {
    let g = vec![vec![1, 2], vec![0, 2], vec![0, 1, 3], vec![2], vec![5], vec![4, 6], vec![5], vec![], vec![]];
    println!("{}", componentes(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
