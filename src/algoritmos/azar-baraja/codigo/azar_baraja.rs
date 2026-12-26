// @mostrar
use std::collections::BTreeMap;

fn reparto(xs: &mut Vec<u8>, justa: bool, i: usize, veces: &mut BTreeMap<Vec<u8>, u32>) {
    if i == xs.len() { // veces: cada orden y cuántas suertes llevan a él
        *veces.entry(xs.clone()).or_default() += 1;
        return;
    }
    let desde = if justa { i } else { 0 }; // la justa solo elige entre los que quedan
    for j in desde..xs.len() { // todas las suertes, no una al azar
        xs.swap(i, j);
        reparto(xs, justa, i + 1, veces);
        xs.swap(i, j); // deshace
    }
}
// @fin

fn main() {
    for justa in [false, true] {
        let mut veces = BTreeMap::new();
        reparto(&mut vec![1, 2, 3], justa, 0, &mut veces);
        println!("{}", veces.values().map(|v| v.to_string()).collect::<Vec<_>>().join(" "));
    }
}
