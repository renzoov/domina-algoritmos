// @mostrar
use std::collections::{BTreeSet, HashMap};

// Con un conjunto ordenado por (usos, turno) no hacen falta grupos.
// Cada operación cuesta un logaritmo, y el código es mucho más corto
struct CacheLFU {
    cabe: usize,
    turno: u64,
    datos: HashMap<i32, (i32, u32, u64)>, // llave -> valor, usos, turno
    orden: BTreeSet<(u32, u64, i32)>,     // el primero es el que sale
}

impl CacheLFU {
    fn nuevo(cabe: usize) -> Self {
        Self { cabe, turno: 0, datos: HashMap::new(), orden: BTreeSet::new() }
    }

    fn pon(&mut self, llave: i32, valor: i32, usos: u32) {
        self.turno += 1;
        self.datos.insert(llave, (valor, usos, self.turno));
        self.orden.insert((usos, self.turno, llave));
    }

    fn lee(&mut self, llave: i32) -> i32 {
        let Some(&(valor, usos, turno)) = self.datos.get(&llave) else { return -1 };
        self.orden.remove(&(usos, turno, llave));
        self.pon(llave, valor, usos + 1);
        valor
    }

    fn guarda(&mut self, llave: i32, valor: i32) {
        let mut usos = 1;
        if let Some(&(_, u, turno)) = self.datos.get(&llave) {
            self.orden.remove(&(u, turno, llave));
            usos = u + 1;
        } else if self.datos.len() == self.cabe
            && let Some((_, _, viejo)) = self.orden.pop_first()
        {
            self.datos.remove(&viejo); // el menos usado y más antiguo
        }
        self.pon(llave, valor, usos);
    }
}
// @fin

fn main() {
    let mut c = CacheLFU::nuevo(2);
    c.guarda(1, 10);
    c.guarda(2, 20);
    println!("{}", c.lee(1));
    c.guarda(3, 30);
    println!("{}", c.lee(2));
    println!("{}", c.lee(3));
    c.guarda(4, 40);
    println!("{}", c.lee(1));
}
