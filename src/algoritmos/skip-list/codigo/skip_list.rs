// @mostrar
const NIVELES: usize = 16;

// Los nodos viven en un Vec y se enlazan por posición. El 0 es la cabeza,
// y también significa «no hay siguiente»
struct SkipList {
    nodos: Vec<(i32, [usize; NIVELES])>,
    azar: u64,
}

impl SkipList {
    fn nuevo() -> Self {
        Self { nodos: vec![(0, [0; NIVELES])], azar: 88_172_645_463_325_252 }
    }

    // Rust no trae números al azar: estos bastan para una moneda
    fn moneda(&mut self) -> bool {
        self.azar ^= self.azar << 13;
        self.azar ^= self.azar >> 7;
        self.azar ^= self.azar << 17;
        self.azar & 1 == 0
    }

    // El último menor que x, por nivel
    fn anteriores(&self, x: i32) -> [usize; NIVELES] {
        let (mut n, mut ant) = (0, [0; NIVELES]);
        for k in (0..NIVELES).rev() {
            loop {
                let s = self.nodos[n].1[k];
                if s == 0 || self.nodos[s].0 >= x {
                    break;
                }
                n = s;
            }
            ant[k] = n; // y se baja un nivel
        }
        ant
    }

    fn insertar(&mut self, x: i32) {
        let (ant, nuevo) = (self.anteriores(x), self.nodos.len());
        self.nodos.push((x, [0; NIVELES]));
        for k in 0..NIVELES {
            self.nodos[nuevo].1[k] = self.nodos[ant[k]].1[k];
            self.nodos[ant[k]].1[k] = nuevo;
            if !self.moneda() {
                break;
            }
        }
    }

    fn esta(&self, x: i32) -> bool {
        let s = self.nodos[self.anteriores(x)[0]].1[0];
        s != 0 && self.nodos[s].0 == x
    }

    // El nivel 0 los tiene todos
    fn valores(&self) -> Vec<i32> {
        let (mut r, mut n) = (vec![], self.nodos[0].1[0]);
        while n != 0 {
            r.push(self.nodos[n].0);
            n = self.nodos[n].1[0];
        }
        r
    }
}
// @fin

fn main() {
    let mut s = SkipList::nuevo();
    s.insertar(19);
    s.insertar(3);
    s.insertar(26);
    s.insertar(7);
    s.insertar(12);
    println!("{}", if s.esta(19) { "si" } else { "no" });
    println!("{}", if s.esta(20) { "si" } else { "no" });
    println!("{}", s.valores().iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
