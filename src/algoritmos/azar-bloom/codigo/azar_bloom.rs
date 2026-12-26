// @mostrar
use std::f64::consts::LN_2;

fn medidas(elementos: f64, error: f64) -> (u64, u64) {
    let bits = (elementos * (1.0 / error).ln() / (LN_2 * LN_2)).ceil();
    let funciones = (bits / elementos * LN_2).round();
    (bits as u64, funciones as u64)
}

fn casillas(h1: u64, h2: u64, bits: u64, funciones: u64) -> Vec<u64> { // dos hashes bastan: los demás salen de ellos
    (0..funciones).map(|i| (h1 + i * h2) % bits).collect()
}
// @fin

fn main() {
    for error in [0.01, 0.001] {
        let (bits, funciones) = medidas(1000.0, error);
        println!("{bits} {funciones}");
    }
    println!("{}", casillas(5, 7, 20, 4).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
