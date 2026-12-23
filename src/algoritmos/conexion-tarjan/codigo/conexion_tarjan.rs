// @mostrar
struct Tarjan<'a> {
    red: &'a [Vec<usize>],
    entra: Vec<u32>,
    bajo: Vec<u32>,
    grupo: Vec<i32>,
    pila: Vec<usize>,
    reloj: u32,
    k: i32,
}

impl Tarjan<'_> {
    fn baja(&mut self, x: usize) {
        self.reloj += 1;
        self.entra[x] = self.reloj;
        self.bajo[x] = self.reloj;
        self.pila.push(x);
        for &v in &self.red[x] {
            if self.entra[v] == 0 {
                self.baja(v); // nuevo: se baja a él
                self.bajo[x] = self.bajo[x].min(self.bajo[v]);
            } else if self.grupo[v] == -1 {
                self.bajo[x] = self.bajo[x].min(self.entra[v]); // sigue en la pila
            }
        }
        if self.bajo[x] == self.entra[x] {
            while let Some(y) = self.pila.pop() {
                self.grupo[y] = self.k; // x es el principio de un grupo
                if y == x {
                    break;
                }
            }
            self.k += 1;
        }
    }
}

fn grupos(red: &[Vec<usize>]) -> Vec<i32> {
    let n = red.len();
    let (entra, bajo) = (vec![0; n], vec![0; n]);
    let mut t = Tarjan { red, entra, bajo, grupo: vec![-1; n], pila: vec![], reloj: 0, k: 0 };
    for x in 0..n {
        if t.entra[x] == 0 {
            t.baja(x);
        }
    }
    t.grupo
}
// @fin

fn main() {
    let g = vec![vec![1], vec![2, 4], vec![0, 3], vec![4], vec![5], vec![3, 6], vec![7], vec![6]];
    println!("{}", grupos(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
