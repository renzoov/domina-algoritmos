// @mostrar
fn primera(red: &[Vec<usize>], x: usize, vistos: &mut [bool], sale: &mut Vec<usize>) {
    vistos[x] = true;
    for &v in &red[x] {
        if !vistos[v] {
            primera(red, v, vistos, sale);
        }
    }
    sale.push(x); // apunta cada nodo al salir
}

fn grupos(red: &[Vec<usize>]) -> Vec<i32> {
    let n = red.len();
    let mut al_reves = vec![vec![]; n];
    for a in 0..n {
        for &b in &red[a] {
            al_reves[b].push(a);
        }
    }
    let (mut vistos, mut sale) = (vec![false; n], vec![]);
    for x in 0..n {
        if !vistos[x] {
            primera(red, x, &mut vistos, &mut sale);
        }
    }
    let mut grupo = vec![-1; n];
    let mut k = 0;
    for &inicio in sale.iter().rev() {
        if grupo[inicio] != -1 {
            continue; // del último que salió al primero
        }
        grupo[inicio] = k;
        let mut pila = vec![inicio];
        while let Some(x) = pila.pop() {
            for &v in &al_reves[x] {
                if grupo[v] == -1 {
                    grupo[v] = k; // con las flechas al revés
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
    let g = vec![vec![1], vec![2, 4], vec![0, 3], vec![4], vec![5], vec![3, 6], vec![7], vec![6]];
    println!("{}", grupos(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
