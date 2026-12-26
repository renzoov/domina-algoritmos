// @mostrar
fn trios(mut xs: Vec<i32>) -> Vec<[i32; 3]> {
    xs.sort_unstable();
    let mut sale = vec![];
    for f in 0..xs.len() { // el primero, fijo
        if f > 0 && xs[f] == xs[f - 1] {
            continue; // ya se probó con este valor
        }
        let (mut i, mut j) = (f + 1, xs.len() - 1);
        while i < j {
            let suma = xs[f] + xs[i] + xs[j];
            if suma < 0 {
                i += 1;
            } else if suma > 0 {
                j -= 1;
            } else {
                sale.push([xs[f], xs[i], xs[j]]);
                i += 1;
                while i < j && xs[i] == xs[i - 1] {
                    i += 1; // salta los iguales
                }
                j -= 1;
            }
        }
    }
    sale
}
// @fin

fn main() {
    for [a, b, c] in trios(vec![2, -1, 0, 1, -1, 2, -3]) {
        println!("{a} {b} {c}");
    }
}
