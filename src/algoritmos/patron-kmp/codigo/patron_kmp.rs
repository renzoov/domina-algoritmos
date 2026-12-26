// @mostrar
fn tabla(p: &[u8]) -> Vec<usize> {
    let mut b = vec![0; p.len()]; // b[i]: el borde más largo de p[0..=i]
    let mut k = 0;
    for i in 1..p.len() {
        while k > 0 && p[i] != p[k] {
            k = b[k - 1]; // no sigue: se prueba un borde más corto
        }
        if p[i] == p[k] {
            k += 1;
        }
        b[i] = k;
    }
    b
}

fn buscar(texto: &[u8], p: &[u8]) -> Vec<usize> {
    let (b, mut k) = (tabla(p), 0); // k: cuántas letras del patrón ya coinciden
    let mut donde = vec![];
    for (i, &c) in texto.iter().enumerate() { // i nunca retrocede
        while k > 0 && c != p[k] {
            k = b[k - 1];
        }
        if c == p[k] {
            k += 1;
        }
        if k == p.len() {
            donde.push(i + 1 - k);
            k = b[k - 1]; // se sigue buscando
        }
    }
    donde
}
// @fin

fn main() {
    let une = |v: Vec<usize>| v.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" ");
    println!("{}", une(tabla(b"ABABC")));
    println!("{}", une(buscar(b"ABABABC", b"ABABC")));
}
