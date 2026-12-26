// @mostrar
use std::collections::HashMap;
use std::hash::{BuildHasher, Hasher, RandomState};

#[derive(Default)]
struct Bolsa {
    xs: Vec<i32>,               // los elementos, sin huecos
    donde: HashMap<i32, usize>, // elemento -> su posición en xs
}

impl Bolsa {
    fn meter(&mut self, x: i32) -> bool {
        if self.donde.contains_key(&x) {
            return false;
        }
        self.donde.insert(x, self.xs.len());
        self.xs.push(x);
        true
    }

    fn sacar(&mut self, x: i32) -> bool {
        let Some(i) = self.donde.remove(&x) else { return false };
        self.xs.swap_remove(i); // pone el último en el hueco
        if let Some(&movido) = self.xs.get(i) {
            self.donde.insert(movido, i);
        }
        true
    }

    fn al_azar(&self) -> i32 {
        // la biblioteca estándar no trae azar; en un proyecto se usa el paquete rand
        let r = RandomState::new().build_hasher().finish() as usize;
        self.xs[r % self.xs.len()]
    }
}
// @fin

fn main() {
    let di = |v| if v { "si" } else { "no" };
    let mut b = Bolsa::default();
    println!("{} {} {}", di(b.meter(5)), di(b.meter(7)), di(b.meter(5)));
    println!("{} {}", di(b.sacar(5)), b.al_azar());
}
