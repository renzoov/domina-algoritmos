// @mostrar
struct Fenwick {
    t: Vec<i64>,
}

impl Fenwick {
    fn nuevo(xs: &[i64]) -> Self {
        let mut f = Self { t: vec![0; xs.len() + 1] }; // la casilla 0 no se usa
        for (i, &x) in xs.iter().enumerate() {
            f.agrega(i + 1, x);
        }
        f
    }

    // Posiciones desde 1
    fn agrega(&mut self, mut i: usize, d: i64) {
        while i < self.t.len() {
            self.t[i] += d;
            i += i & i.wrapping_neg(); // el siguiente que contiene a i
        }
    }

    // Suma de los i primeros
    fn primeros(&self, mut i: usize) -> i64 {
        let mut s = 0;
        while i > 0 {
            s += self.t[i];
            i &= i - 1; // quitar el último 1
        }
        s
    }
}
// @fin

fn main() {
    let mut f = Fenwick::nuevo(&[3, 1, 4, 1, 5, 9, 2, 6]);
    println!("{}", f.primeros(6));
    f.agrega(3, 10);
    println!("{}", f.primeros(6));
    println!("{}", f.primeros(2));
}
