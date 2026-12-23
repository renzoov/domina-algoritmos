// @mostrar
const INFINITO: i32 = 1_000_000_000; // sumar dos no se sale del i32

struct Distancias {
    d: Vec<Vec<i32>>,
}

impl Distancias {
    fn nuevo(n: usize, aristas: &[(usize, usize, i32)]) -> Self {
        let mut d = vec![vec![INFINITO; n]; n];
        for i in 0..n {
            d[i][i] = 0;
        }
        for &(a, b, peso) in aristas {
            d[a][b] = d[a][b].min(peso);
        }
        for k in 0..n {
            for i in 0..n {
                for j in 0..n {
                    d[i][j] = d[i][j].min(d[i][k] + d[k][j]); // ¿mejora pasando por k?
                }
            }
        }
        Self { d }
    }

    fn entre(&self, a: usize, b: usize) -> i32 {
        self.d[a][b]
    }
}
// @fin

fn main() {
    let a = vec![(0, 1, 3), (1, 2, 2), (2, 3, 1), (0, 2, 8), (3, 0, 4)];
    let mut t = Distancias::nuevo(4, &a);
    println!("{}", t.entre(0, 3));
    println!("{}", t.entre(2, 1));
}
