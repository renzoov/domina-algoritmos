// @mostrar
struct ColaIndexada {
    m: Vec<usize>,           // montículo de tareas
    pos: Vec<Option<usize>>, // dónde está cada una
    pri: Vec<i32>,
}

impl ColaIndexada {
    // Tareas de la 0 a la n - 1
    fn nuevo(n: usize) -> Self {
        Self { m: vec![], pos: vec![None; n], pri: vec![0; n] }
    }

    // Añade, o cambia si ya estaba
    fn pon(&mut self, t: usize, p: i32) {
        self.pri[t] = p;
        let i = self.pos[t].unwrap_or_else(|| {
            self.m.push(t);
            self.m.len() - 1
        });
        self.pos[t] = Some(i);
        let i = self.sube(i); // solo una de las dos hará algo
        self.baja(i);
    }

    fn saca(&mut self) -> usize {
        let t = self.m[0];
        self.cambia(0, self.m.len() - 1);
        self.m.pop();
        self.pos[t] = None;
        self.baja(0);
        t
    }

    // El único sitio que mueve posiciones
    fn cambia(&mut self, i: usize, j: usize) {
        self.m.swap(i, j);
        self.pos[self.m[i]] = Some(i);
        self.pos[self.m[j]] = Some(j);
    }

    fn menor(&self, i: usize, j: usize) -> bool {
        self.pri[self.m[i]] < self.pri[self.m[j]]
    }

    fn sube(&mut self, mut i: usize) -> usize {
        while i > 0 && self.menor(i, (i - 1) / 2) {
            self.cambia(i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
        i
    }

    fn baja(&mut self, mut i: usize) {
        while 2 * i + 1 < self.m.len() {
            let mut h = 2 * i + 1;
            if h + 1 < self.m.len() && self.menor(h + 1, h) {
                h += 1;
            }
            if !self.menor(h, i) {
                return;
            }
            self.cambia(i, h);
            i = h;
        }
    }
}
// @fin

fn main() {
    let mut q = ColaIndexada::nuevo(3);
    q.pon(0, 50);
    q.pon(1, 20);
    q.pon(2, 30);
    q.pon(0, 10);
    println!("{}", q.saca());
    println!("{}", q.saca());
    println!("{}", q.saca());
}
