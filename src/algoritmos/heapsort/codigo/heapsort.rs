// @mostrar
fn heapsort(xs: &mut [i32]) {
    for i in (0..xs.len() / 2).rev() {
        hundir(xs, i); // montículo de máximos
    }
    for fin in (1..xs.len()).rev() {
        xs.swap(0, fin); // el mayor, a su sitio
        hundir(&mut xs[..fin], 0); // solo hasta fin
    }
}

fn hundir(xs: &mut [i32], mut i: usize) {
    while 2 * i + 1 < xs.len() {
        let mut h = 2 * i + 1;
        if h + 1 < xs.len() && xs[h + 1] > xs[h] {
            h += 1; // el mayor de los dos hijos
        }
        if xs[i] >= xs[h] {
            break;
        }
        xs.swap(i, h);
        i = h;
    }
}
// @fin

fn main() {
    let mut xs = [5, 9, 3, 7, 1, 8];
    heapsort(&mut xs);
    println!("{}", xs.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
