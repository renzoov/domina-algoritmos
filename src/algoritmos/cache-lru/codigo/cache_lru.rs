// @mostrar
use std::collections::HashMap;

struct Nodo {
    llave: i32,
    valor: i32,
    ant: usize,
    sig: usize,
}

// Los nodos viven en un Vec y se enlazan por posición. El 0 es el centinela
struct CacheLRU {
    cabe: usize,
    donde: HashMap<i32, usize>, // llave -> posición
    nodos: Vec<Nodo>,           // después del 0, lo más reciente
}

impl CacheLRU {
    fn nuevo(cabe: usize) -> Self {
        let centro = Nodo { llave: 0, valor: 0, ant: 0, sig: 0 };
        Self { cabe, donde: HashMap::new(), nodos: vec![centro] }
    }

    fn quita(&mut self, i: usize) {
        let (a, s) = (self.nodos[i].ant, self.nodos[i].sig);
        self.nodos[a].sig = s;
        self.nodos[s].ant = a;
    }

    fn al_frente(&mut self, i: usize) {
        let s = self.nodos[0].sig;
        self.nodos[i].ant = 0;
        self.nodos[i].sig = s;
        self.nodos[s].ant = i;
        self.nodos[0].sig = i;
    }

    fn lee(&mut self, llave: i32) -> i32 {
        let Some(&i) = self.donde.get(&llave) else { return -1 };
        self.quita(i); // leer también es usar
        self.al_frente(i);
        self.nodos[i].valor
    }

    fn guarda(&mut self, llave: i32, valor: i32) {
        let i = if let Some(&i) = self.donde.get(&llave) {
            self.quita(i);
            i
        } else if self.donde.len() == self.cabe {
            let viejo = self.nodos[0].ant; // el último: su sitio se aprovecha
            self.quita(viejo);
            self.donde.remove(&self.nodos[viejo].llave);
            viejo
        } else {
            self.nodos.push(Nodo { llave, valor, ant: 0, sig: 0 });
            self.nodos.len() - 1
        };
        self.nodos[i].llave = llave;
        self.nodos[i].valor = valor;
        self.donde.insert(llave, i);
        self.al_frente(i);
    }
}
// @fin

fn main() {
    let mut c = CacheLRU::nuevo(2);
    c.guarda(1, 10);
    c.guarda(2, 20);
    println!("{}", c.lee(1));
    c.guarda(3, 30);
    println!("{}", c.lee(2));
    println!("{}", c.lee(3));
}
