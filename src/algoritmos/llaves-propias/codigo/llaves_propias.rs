use std::collections::HashMap;

// @mostrar
#[derive(PartialEq, Eq, Hash)] // crea la igualdad y el hash
struct Punto {
    x: i32,
    y: i32,
}
// @fin

fn main() {
    let mut tesoros = HashMap::new();
    tesoros.insert(Punto { x: 2, y: 3 }, "vacio");
    tesoros.insert(Punto { x: 5, y: 1 }, "mapa");
    tesoros.insert(Punto { x: 2, y: 3 }, "cofre");
    println!("{}", tesoros[&Punto { x: 2, y: 3 }]);
    println!("{}", tesoros.len());
}
