use std::collections::BTreeSet;

fn main() {
    // @mostrar
    let orden = BTreeSet::from([8, 3, 10, 1, 6]); // un árbol B

    println!("{}", orden.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", orden.first().unwrap());
    println!("{}", orden.range(7..).next().unwrap()); // el siguiente del 6
    // @fin
}
