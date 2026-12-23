// @mostrar
struct TablaDispersa {
    t: Vec<Vec<i32>>, // t[k][i]: mínimo de 2^k desde i
}

impl TablaDispersa {
    fn nuevo(xs: &[i32]) -> Self {
        let mut t = vec![xs.to_vec()];
        let mut w = 1;
        while 2 * w <= xs.len() {
            let u = &t[t.len() - 1];
            let fila = (0..=xs.len() - 2 * w).map(|i| u[i].min(u[i + w])).collect();
            t.push(fila);
            w *= 2;
        }
        Self { t }
    }

    fn minimo(&self, a: usize, b: usize) -> i32 {
        let k = (b - a + 1).ilog2() as usize; // la mayor potencia que cabe
        self.t[k][a].min(self.t[k][b + 1 - (1 << k)])
    }
}
// @fin

fn main() {
    let mut t = TablaDispersa::nuevo(&[5, 2, 4, 7, 1, 3, 6]);
    println!("{}", t.minimo(0, 3));
    println!("{}", t.minimo(1, 6));
    println!("{}", t.minimo(2, 3));
}
