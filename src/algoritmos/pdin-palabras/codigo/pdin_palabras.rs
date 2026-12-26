// @mostrar
use std::collections::HashSet;

fn separar(texto: &str, palabras: &HashSet<&str>) -> Option<String> {
    let n = texto.len();
    let mut desde = vec![None; n + 1]; // desde[i]: dónde empieza la última palabra de los i primeros
    desde[0] = Some(0);
    for i in 1..=n {
        desde[i] = (0..i).find(|&j| desde[j].is_some() && palabras.contains(&texto[j..i]));
    }
    let (mut sale, mut i) = (vec![], n);
    while i > 0 { // de atrás hacia delante
        let j = desde[i]?; // si no se puede, devuelve None
        sale.push(&texto[j..i]);
        i = j;
    }
    sale.reverse();
    Some(sale.join(" "))
}
// @fin

fn main() {
    println!("{}", separar("panaltos", &HashSet::from(["pan", "panal", "al", "altos"])).unwrap());
}
