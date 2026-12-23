// @mostrar
struct ArbolPerezoso {
    n: usize,
    t: Vec<i64>,    // sumas, ya al día
    pend: Vec<i64>, // lo que falta pasar a los hijos
}

impl ArbolPerezoso {
    fn nuevo(xs: &[i64]) -> Self {
        let n = xs.len();
        let mut s = Self { n, t: vec![0; 4 * n], pend: vec![0; 4 * n] };
        for (p, &v) in xs.iter().enumerate() {
            s.agrega(p, p, v);
        }
        s
    }

    fn aplica(&mut self, i: usize, largo: usize, d: i64) {
        self.t[i] += d * largo as i64;
        self.pend[i] += d;
    }

    // Repartir lo pendiente
    fn baja(&mut self, i: usize, x: usize, m: usize, y: usize) {
        let d = std::mem::take(&mut self.pend[i]);
        self.aplica(2 * i, m - x + 1, d);
        self.aplica(2 * i + 1, y - m, d);
    }

    fn agrega(&mut self, a: usize, b: usize, d: i64) {
        self.pon((a, b), d, 1, 0, self.n - 1);
    }

    fn pon(&mut self, (a, b): (usize, usize), d: i64, i: usize, x: usize, y: usize) {
        if y < a || b < x {
            return;
        }
        if a <= x && y <= b {
            self.aplica(i, y - x + 1, d); // dentro del todo: apuntar y parar
            return;
        }
        let m = (x + y) / 2;
        self.baja(i, x, m, y);
        self.pon((a, b), d, 2 * i, x, m);
        self.pon((a, b), d, 2 * i + 1, m + 1, y);
        self.t[i] = self.t[2 * i] + self.t[2 * i + 1];
    }

    fn suma(&mut self, a: usize, b: usize) -> i64 {
        self.pide((a, b), 1, 0, self.n - 1)
    }

    fn pide(&mut self, (a, b): (usize, usize), i: usize, x: usize, y: usize) -> i64 {
        if y < a || b < x {
            return 0;
        }
        if a <= x && y <= b {
            return self.t[i];
        }
        let m = (x + y) / 2;
        self.baja(i, x, m, y); // antes de mirar a los hijos
        self.pide((a, b), 2 * i, x, m) + self.pide((a, b), 2 * i + 1, m + 1, y)
    }
}
// @fin

fn main() {
    let mut t = ArbolPerezoso::nuevo(&[3, 1, 4, 1, 5, 9, 2, 6]);
    t.agrega(0, 3, 10);
    println!("{}", t.suma(2, 5));
    t.agrega(2, 7, 1);
    println!("{}", t.suma(0, 7));
}
