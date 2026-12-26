// @mostrar
use std::cmp::Reverse;

fn cajas(medidas: &[(i32, i32)]) -> usize {
    let mut orden = medidas.to_vec();
    orden.sort_by_key(|&(ancho, alto)| (ancho, Reverse(alto))); // ancho igual: la más alta, antes
    let mut finales: Vec<i32> = vec![]; // finales[k]: el menor alto que cierra una fila de k + 1
    for (_, alto) in orden {
        let k = finales.partition_point(|&f| f < alto);
        if k == finales.len() {
            finales.push(alto); // alarga
        } else {
            finales[k] = alto; // mejora un final
        }
    }
    finales.len()
}
// @fin

fn main() {
    println!("{}", cajas(&[(5, 4), (6, 4), (6, 7), (2, 3), (4, 8)]));
}
