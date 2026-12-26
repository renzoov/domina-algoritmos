// @mostrar
fn lcp(t: &[u8], sufijos: &[usize]) -> Vec<usize> {
    let n = t.len();
    let (mut puesto, mut res, mut h) = (vec![0; n], vec![0; n], 0usize);
    for (k, &i) in sufijos.iter().enumerate() {
        puesto[i] = k; // en qué puesto quedó el sufijo i
    }
    for i in 0..n { // en el orden del texto, no en el del arreglo
        if puesto[i] == 0 {
            h = 0; // el primero no tiene anterior
            continue;
        }
        let j = sufijos[puesto[i] - 1]; // el sufijo que va justo antes
        while i + h < n && j + h < n && t[i + h] == t[j + h] {
            h += 1;
        }
        res[puesto[i]] = h;
        h = h.saturating_sub(1); // el siguiente comparte, como mínimo, una menos
    }
    res
}
// @fin

fn main() {
    let r: Vec<String> = lcp(b"banana", &[5, 3, 1, 0, 4, 2]).iter().map(|x| x.to_string()).collect();
    println!("{}", r.join(" "));
}
