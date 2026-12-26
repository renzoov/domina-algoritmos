// @mostrar
enum Anidado {
    Uno(i32),
    Varios(Vec<Anidado>),
}
use Anidado::*;

struct Aplanador {
    pila: Vec<std::vec::IntoIter<Anidado>>, // por dónde va en cada nivel
}

impl Aplanador {
    fn nuevo(cosas: Vec<Anidado>) -> Self {
        Self { pila: vec![cosas.into_iter()] }
    }
}

impl Iterator for Aplanador { // con esto ya funciona en un for
    type Item = i32;

    fn next(&mut self) -> Option<i32> {
        while let Some(nivel) = self.pila.last_mut() {
            match nivel.next() {
                None => {
                    self.pila.pop(); // este nivel se ha acabado
                }
                Some(Varios(xs)) => self.pila.push(xs.into_iter()), // un nivel más adentro
                Some(Uno(x)) => return Some(x),
            }
        }
        None
    }
}
// @fin

fn main() {
    let cosas = vec![Uno(1), Varios(vec![Uno(2), Varios(vec![Uno(3)])]), Varios(vec![]), Uno(4)];
    let sale: Vec<String> = Aplanador::nuevo(cosas).map(|x| x.to_string()).collect();
    println!("{}", sale.join(" "));
}
