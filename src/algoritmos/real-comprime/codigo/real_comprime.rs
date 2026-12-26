// @mostrar
fn diferencias(xs: &[i32]) -> Vec<i32> { // cada uno, menos el anterior
    (0..xs.len()).map(|i| xs[i] - if i > 0 { xs[i - 1] } else { 0 }).collect()
}

fn rachas(xs: &[i32]) -> Vec<(i32, usize)> {
    xs.chunk_by(|a, b| a == b).map(|r| (r[0], r.len())).collect()
}

fn recupera(rs: &[(i32, usize)]) -> Vec<i32> { // al revés, sin perder nada
    let (mut xs, mut va) = (vec![], 0);
    for &(d, veces) in rs {
        for _ in 0..veces {
            va += d;
            xs.push(va);
        }
    }
    xs
}
// @fin

fn main() {
    let fila = [10, 12, 14, 16, 18, 20, 20, 20, 20];
    println!("{}", rachas(&fila).len());
    let rs = rachas(&diferencias(&fila));
    println!("{}", rs.iter().map(|(x, n)| format!("{x}x{n}")).collect::<Vec<_>>().join(" "));
    assert_eq!(recupera(&rs), fila);
}
