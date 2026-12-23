// @mostrar
struct ArbolSuma {
    n: usize,
    t: Vec<i64>,
}

impl ArbolSuma {
    fn nuevo(xs: &[i64]) -> Self {
        let mut s = Self { n: xs.len(), t: vec![0; 4 * xs.len()] };
        s.construye(xs, 1, 0, s.n - 1);
        s
    }

    // El nodo i resume de x a y
    fn construye(&mut self, xs: &[i64], i: usize, x: usize, y: usize) {
        if x == y {
            self.t[i] = xs[x];
            return;
        }
        let m = (x + y) / 2;
        self.construye(xs, 2 * i, x, m);
        self.construye(xs, 2 * i + 1, m + 1, y);
        self.t[i] = self.t[2 * i] + self.t[2 * i + 1];
    }

    fn suma(&self, a: usize, b: usize) -> i64 {
        self.pide(a, b, 1, 0, self.n - 1)
    }

    fn pide(&self, a: usize, b: usize, i: usize, x: usize, y: usize) -> i64 {
        if y < a || b < x {
            return 0; // fuera del todo
        }
        if a <= x && y <= b {
            return self.t[i]; // dentro del todo
        }
        let m = (x + y) / 2; // a medias: bajar
        self.pide(a, b, 2 * i, x, m) + self.pide(a, b, 2 * i + 1, m + 1, y)
    }

    fn cambia(&mut self, p: usize, v: i64) {
        self.pon(p, v, 1, 0, self.n - 1);
    }

    fn pon(&mut self, p: usize, v: i64, i: usize, x: usize, y: usize) {
        if x == y {
            self.t[i] = v;
            return;
        }
        let m = (x + y) / 2;
        if p <= m {
            self.pon(p, v, 2 * i, x, m);
        } else {
            self.pon(p, v, 2 * i + 1, m + 1, y);
        }
        self.t[i] = self.t[2 * i] + self.t[2 * i + 1]; // rehacer al volver
    }
}
// @fin

fn main() {
    let mut t = ArbolSuma::nuevo(&[3, 1, 4, 1, 5, 9, 2, 6]);
    println!("{}", t.suma(2, 6));
    t.cambia(4, 0);
    println!("{}", t.suma(2, 6));
}
