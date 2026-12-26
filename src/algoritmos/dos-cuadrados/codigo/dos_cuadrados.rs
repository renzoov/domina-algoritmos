// @mostrar
fn cuadrados(xs: &[i32]) -> Vec<i32> {
    let mut sale = vec![0; xs.len()];
    let (mut i, mut j) = (0, xs.len()); // j apunta detrás del último
    for k in (0..xs.len()).rev() { // se llena desde el final
        let (a, b) = (xs[i].pow(2), xs[j - 1].pow(2));
        if a > b { i += 1 } else { j -= 1 } // el mayor está en una de las puntas
        sale[k] = a.max(b);
    }
    sale
}
// @fin

fn main() {
    println!("{}", cuadrados(&[-7, -2, 0, 3, 5]).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
