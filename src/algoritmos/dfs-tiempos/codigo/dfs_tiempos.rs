// @mostrar
struct Tiempos {
    entra: Vec<u32>,
    sale: Vec<u32>,
    reloj: u32,
}

impl Tiempos {
    fn nuevo(red: &[Vec<usize>]) -> Self {
        let n = red.len();
        let mut t = Self { entra: vec![0; n], sale: vec![0; n], reloj: 0 };
        t.baja(red, 0);
        t
    }

    fn baja(&mut self, red: &[Vec<usize>], nodo: usize) {
        self.reloj += 1;
        self.entra[nodo] = self.reloj; // al llegar
        for &v in &red[nodo] {
            if self.entra[v] == 0 {
                self.baja(red, v);
            }
        }
        self.reloj += 1;
        self.sale[nodo] = self.reloj; // al irse
    }

    /// ¿b cuelga de a?
    fn dentro(&self, a: usize, b: usize) -> bool {
        self.entra[a] < self.entra[b] && self.sale[b] < self.sale[a]
    }
}
// @fin

fn main() {
    let g = vec![vec![1, 2], vec![3, 4], vec![5], vec![], vec![], vec![]];
    let mut t = Tiempos::nuevo(&g);
    println!("{}", if t.dentro(1, 4) { "si" } else { "no" });
    println!("{}", if t.dentro(2, 4) { "si" } else { "no" });
    println!("{}", if t.dentro(0, 5) { "si" } else { "no" });
}
