// @mostrar
struct SumasPrefijo {
    p: Vec<i64>, // p[i]: suma de los i primeros
}

impl SumasPrefijo {
    fn nuevo(xs: &[i64]) -> Self {
        let mut p = vec![0];
        for x in xs {
            p.push(p[p.len() - 1] + x);
        }
        Self { p }
    }

    // De a hasta b, los dos incluidos
    fn suma(&self, a: usize, b: usize) -> i64 {
        self.p[b + 1] - self.p[a]
    }
}
// @fin

fn main() {
    let mut s = SumasPrefijo::nuevo(&[3, 1, 4, 1, 5, 9, 2, 6]);
    println!("{}", s.suma(2, 5));
    println!("{}", s.suma(0, 7));
}
