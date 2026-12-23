// @mostrar
fn subida(xs: &[i32]) -> usize {
    let mut d: Vec<usize> = vec![]; // d[i]: la más larga que acaba justo en i
    for (i, x) in xs.iter().enumerate() {
        let antes = (0..i).filter(|&j| xs[j] < *x).map(|j| d[j]).max();
        d.push(1 + antes.unwrap_or(0));
    }
    d.into_iter().max().unwrap_or(0)
}

fn subida_rapida(xs: &[i32]) -> usize {
    let mut finales = vec![]; // finales[k]: el menor final de una subida de k + 1
    for &x in xs {
        let k = finales.partition_point(|&y| y < x); // búsqueda binaria
        if k == finales.len() {
            finales.push(x);
        } else {
            finales[k] = x; // sustituye
        }
    }
    finales.len()
}
// @fin

fn main() {
    let xs = [3, 1, 4, 1, 5, 9, 2, 6];
    println!("{}", subida(&xs));
    println!("{}", subida_rapida(&xs));
}
