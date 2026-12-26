// @mostrar
fn mezcla(a: &mut [i32], n: usize, b: &[i32]) { // a tiene n datos, y detrás hueco para b
    let (mut i, mut j) = (n, b.len()); // cuántos quedan en cada una
    while j > 0 { // mientras quede algo en b
        let k = i + j - 1; // el sitio libre, desde el final
        if i > 0 && a[i - 1] > b[j - 1] {
            a[k] = a[i - 1];
            i -= 1;
        } else {
            a[k] = b[j - 1];
            j -= 1;
        }
    }
}
// @fin

fn main() {
    let mut a = [1, 4, 7, 0, 0, 0];
    mezcla(&mut a, 3, &[2, 5, 6]);
    println!("{}", a.map(|x| x.to_string()).join(" "));
}
