// @mostrar
struct Ancestros {
    prof: Vec<usize>,
    arr: Vec<Vec<usize>>, // arr[k][v]: subir 2^k
}

impl Ancestros {
    // Cada padre va antes que sus hijos
    fn nuevo(padres: &[i32]) -> Self {
        let n = padres.len();
        let primera: Vec<usize> = padres.iter().map(|&p| p.max(0) as usize).collect();
        let mut prof = vec![0; n];
        for v in 1..n {
            prof[v] = prof[primera[v]] + 1;
        }
        let mut arr = vec![primera];
        for _ in 0..=n.ilog2() {
            let u = &arr[arr.len() - 1];
            let fila = u.iter().map(|&p| u[p]).collect();
            arr.push(fila);
        }
        Self { prof, arr }
    }

    fn sube(&self, mut v: usize, k: usize) -> usize {
        for (j, salto) in self.arr.iter().enumerate() {
            if k >> j & 1 == 1 {
                v = salto[v]; // el bit j de k es 1
            }
        }
        v
    }

    fn comun(&self, mut a: usize, mut b: usize) -> usize {
        if self.prof[a] < self.prof[b] {
            (a, b) = (b, a);
        }
        a = self.sube(a, self.prof[a] - self.prof[b]); // 1. igualar
        if a == b {
            return a;
        }
        for salto in self.arr.iter().rev() {
            // 2. subir sin llegar a juntarse
            if salto[a] != salto[b] {
                (a, b) = (salto[a], salto[b]);
            }
        }
        self.arr[0][a] // 3. el padre
    }
}
// @fin

fn main() {
    let mut t = Ancestros::nuevo(&[-1, 0, 1, 2, 3, 4, 1, 6, 7]);
    println!("{}", t.comun(5, 8));
    println!("{}", t.comun(5, 3));
    println!("{}", t.sube(5, 3));
}
