// @mostrar
fn construir(xs: &mut [i32]) {
    // Las hojas ya cumplen: se empieza por el último padre
    for i in (0..xs.len() / 2).rev() {
        hundir(xs, i);
    }
}

fn hundir(xs: &mut [i32], mut i: usize) {
    while 2 * i + 1 < xs.len() {
        let mut h = 2 * i + 1;
        if h + 1 < xs.len() && xs[h + 1] < xs[h] {
            h += 1;
        }
        if xs[i] <= xs[h] {
            break;
        }
        xs.swap(i, h);
        i = h;
    }
}
// @fin

fn main() {
    let mut xs = [9, 7, 5, 3, 8, 2, 1];
    construir(&mut xs);
    println!("{}", xs.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
