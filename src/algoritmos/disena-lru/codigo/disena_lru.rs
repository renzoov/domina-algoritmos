// @mostrar
use std::collections::{BTreeMap, HashMap};

struct CacheLRU {
    cabe: usize,
    reloj: u64,                            // sube con cada uso
    datos: HashMap<String, (i32, u64)>,    // llave -> valor y último uso
    usos: BTreeMap<u64, String>,           // último uso -> llave, en orden
}

impl CacheLRU {
    fn nueva(cabe: usize) -> Self {
        Self { cabe, reloj: 0, datos: HashMap::new(), usos: BTreeMap::new() }
    }

    fn lee(&mut self, llave: &str) -> Option<i32> {
        let (valor, uso) = self.datos.get_mut(llave)?;
        self.usos.remove(uso);
        self.reloj += 1;
        *uso = self.reloj; // leer también es usar
        self.usos.insert(self.reloj, llave.to_string());
        Some(*valor)
    }

    fn guarda(&mut self, llave: &str, valor: i32) {
        self.reloj += 1;
        if let Some((_, uso)) = self.datos.insert(llave.to_string(), (valor, self.reloj)) {
            self.usos.remove(&uso);
        }
        self.usos.insert(self.reloj, llave.to_string());
        if self.datos.len() > self.cabe {
            let (_, vieja) = self.usos.pop_first().unwrap(); // fuera el más antiguo
            self.datos.remove(&vieja);
        }
    }
}
// @fin

fn main() {
    let mut c = CacheLRU::nueva(2);
    c.guarda("a", 1);
    c.guarda("b", 2);
    c.lee("a");
    c.guarda("c", 3);
    let r: Vec<String> = ["a", "b", "c"].iter().map(|k| c.lee(k).map_or("no".to_string(), |v| v.to_string())).collect();
    println!("{}", r.join(" "));
}
