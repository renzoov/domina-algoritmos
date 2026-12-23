fn main() {
    // @mostrar
    let mut lista = vec![5, 8, 2, 6];
    let ultimo = lista[lista.len() - 1];  // 6
    lista.push(9);                        // 5 8 2 6 9
    lista.insert(1, 7);                   // 5 7 8 2 6 9
    lista.remove(0);                      // 7 8 2 6 9
    let tramo = lista[1..4].to_vec();     // 8 2 6
    let mut copia = lista.clone();
    copia[0] = 0;                         // lista no cambia
    // @fin
    println!("{ultimo}");
    for x in [tramo, lista, copia] {
        println!("{}", x.iter().map(|n| n.to_string()).collect::<Vec<_>>().join(" "));
    }
}
