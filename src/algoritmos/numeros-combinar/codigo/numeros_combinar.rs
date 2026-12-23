// @mostrar
const M: u64 = 1_000_000_007;

struct Combinaciones {
    fact: Vec<u64>,
    inv: Vec<u64>,
}

impl Combinaciones {
    fn nuevo(n: usize) -> Self {
        let mut fact = vec![1; n + 1];
        for i in 1..=n {
            fact[i] = fact[i - 1] * i as u64 % M;
        }
        let (mut r, mut b, mut e) = (1, fact[n], M - 2);
        while e > 0 {
            if e & 1 == 1 {
                r = r * b % M; // un solo inverso con potencia
            }
            b = b * b % M;
            e >>= 1;
        }
        let mut inv = vec![r; n + 1];
        for i in (1..=n).rev() {
            inv[i - 1] = inv[i] * i as u64 % M; // los demás, hacia atrás
        }
        Self { fact, inv }
    }

    fn cuantas(&self, n: usize, k: usize) -> u64 {
        if k > n {
            return 0;
        }
        self.fact[n] * self.inv[k] % M * self.inv[n - k] % M
    }
}
// @fin

fn main() {
    let mut tabla = Combinaciones::nuevo(1000);
    println!("{}", tabla.cuantas(5, 2));
    println!("{}", tabla.cuantas(1000, 500));
}
