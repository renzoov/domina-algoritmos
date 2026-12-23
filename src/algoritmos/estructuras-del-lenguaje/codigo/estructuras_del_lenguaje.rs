// @mostrar
use std::collections::{HashMap, HashSet, VecDeque};
// @fin

fn main() {
    // @mostrar
    // Vec: arreglo dinámico
    let mut lista = vec![5, 2, 9];
    lista.push(4);
    lista.sort(); // 2 4 5 9

    // Pila: un Vec, por el final
    let mut pila = vec![1, 2];
    let cima = pila.pop(); // Some(2)

    // Cola: VecDeque, por los dos extremos
    let mut cola = VecDeque::from([1, 2]);
    let primero = cola.pop_front(); // Some(1)

    // Conjunto: sin repetidos
    let distintos = HashSet::from([1, 2, 2, 3]).len(); // 3

    // Mapa: de llave a valor
    let mut mapa = HashMap::new();
    for palabra in ["sol", "mar", "sol"] {
        *mapa.entry(palabra).or_insert(0) += 1;
    }
    let veces = mapa["sol"]; // 2
    // @fin
    let textos: Vec<String> = lista.iter().map(|n| n.to_string()).collect();
    println!("{}", textos.join(" "));
    println!("{}\n{}", cima.unwrap(), primero.unwrap());
    println!("{distintos}\n{veces}");
}
