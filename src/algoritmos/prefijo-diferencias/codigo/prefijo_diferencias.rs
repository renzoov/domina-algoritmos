// @mostrar
fn aplica(n: usize, cambios: &[(usize, usize, i32)]) -> Vec<i32> {
    let mut d = vec![0; n + 1]; // un hueco más, para los que llegan al final
    for &(desde, hasta, x) in cambios {
        d[desde] += x; // aquí empieza
        d[hasta + 1] -= x; // aquí ya no
    }
    for i in 1..n {
        d[i] += d[i - 1]; // sumas de prefijos: cada uno, con todo lo anterior
    }
    d.truncate(n);
    d
}
// @fin

fn main() {
    let r = aplica(6, &[(1, 3, 2), (2, 5, 3), (0, 1, -1)]);
    println!("{}", r.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
