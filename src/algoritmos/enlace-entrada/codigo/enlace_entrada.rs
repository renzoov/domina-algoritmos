// @mostrar
// Con Box no puede haber ciclos: aquí las flechas son posiciones.
fn entrada(sig: &[Option<usize>], inicio: usize) -> Option<usize> {
    let (mut lento, mut rapido) = (inicio, inicio);
    loop {
        lento = sig[lento]?; // con None, no hay ciclo
        rapido = sig[sig[rapido]?]?;
        if lento == rapido { // hay ciclo
            let mut otro = inicio;
            while otro != lento { // los dos, de uno en uno
                (otro, lento) = (sig[otro]?, sig[lento]?);
            }
            return Some(otro);
        }
    }
}
// @fin

fn main() {
    let valores = [1, 2, 3, 4, 5, 6];
    let sig = [Some(1), Some(2), Some(3), Some(4), Some(5), Some(2)];
    println!("{}", valores[entrada(&sig, 0).unwrap()]);
}
