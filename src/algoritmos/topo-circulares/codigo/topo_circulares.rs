// @mostrar
fn ciclo(red: &[Vec<usize>]) -> Vec<usize> {
    fn baja(red: &[Vec<usize>], nodo: usize, en_marcha: &mut Vec<usize>, terminados: &mut [bool]) -> bool {
        en_marcha.push(nodo);
        for &v in &red[nodo] {
            if let Some(donde) = en_marcha.iter().position(|&x| x == v) {
                en_marcha.drain(..donde); // el ciclo: desde v hasta aquí
                return true;
            }
            if !terminados[v] && baja(red, v, en_marcha, terminados) {
                return true;
            }
        }
        en_marcha.pop();
        terminados[nodo] = true;
        false
    }
    let mut en_marcha = vec![]; // el camino actual
    let mut terminados = vec![false; red.len()];
    for n in 0..red.len() {
        if !terminados[n] && baja(red, n, &mut en_marcha, &mut terminados) {
            return en_marcha;
        }
    }
    vec![] // no hay ninguno
}
// @fin

fn main() {
    let g = vec![vec![2], vec![2, 3], vec![4], vec![2], vec![3, 5], vec![]];
    println!("{}", ciclo(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
