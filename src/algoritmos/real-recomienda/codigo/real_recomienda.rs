// @mostrar
fn producto(a: &[f64], b: &[f64]) -> f64 {
    a.iter().zip(b).map(|(x, y)| x * y).sum()
}

fn parecido(a: &[f64], b: &[f64]) -> f64 { // 1: mismos gustos; 0: nada en común
    producto(a, b) / (producto(a, a) * producto(b, b)).sqrt()
}

fn recomienda(notas: &[Vec<f64>], yo: usize) -> (usize, usize) {
    let gusta = |u: &usize| parecido(&notas[yo], &notas[*u]);
    let otro = (0..notas.len()).filter(|&u| u != yo).max_by(|a, b| gusta(a).total_cmp(&gusta(b))).unwrap();
    let nuevas = (0..notas[yo].len()).filter(|&p| notas[yo][p] == 0.0); // las que no he visto
    (otro, nuevas.max_by(|&a, &b| notas[otro][a].total_cmp(&notas[otro][b])).unwrap())
}
// @fin

fn main() {
    let notas = vec![vec![5., 4., 1., 0., 0.], vec![1., 0., 5., 0., 4.], vec![5., 5., 0., 3., 1.], vec![0., 1., 4., 2., 5.]];
    let (otro, pelicula) = recomienda(&notas, 0);
    println!("{otro} {} {pelicula}", (parecido(&notas[0], &notas[otro]) * 100.0) as u32);
}
