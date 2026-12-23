// @mostrar
fn k_mayores(xs: &[i32], k: usize) -> Vec<i32> {
    let mut m = xs[..k].to_vec(); // los k primeros, en un montículo de mínimos
    for i in (0..k / 2).rev() {
        hundir(&mut m, i);
    }
    for &x in &xs[k..] {
        if x > m[0] {
            m[0] = x; // gana al peor de los elegidos
            hundir(&mut m, 0);
        }
    }
    m
}

fn hundir(m: &mut [i32], mut i: usize) {
    while 2 * i + 1 < m.len() {
        let mut h = 2 * i + 1;
        if h + 1 < m.len() && m[h + 1] < m[h] {
            h += 1;
        }
        if m[i] <= m[h] {
            break;
        }
        m.swap(i, h);
        i = h;
    }
}
// @fin

fn main() {
    println!("{}", k_mayores(&[5, 2, 9, 4, 7, 1, 8], 3).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
