// @mostrar
#[derive(Default)]
struct Busqueda {
    entra: Vec<u32>,
    bajo: Vec<u32>,
    critico: Vec<bool>,
    reloj: u32,
}

impl Busqueda {
    fn baja(&mut self, red: &[Vec<usize>], x: usize, es_raiz: bool) {
        self.reloj += 1;
        self.entra[x] = self.reloj;
        self.bajo[x] = self.reloj;
        let mut hijos = 0;
        for &v in &red[x] {
            if self.entra[v] != 0 {
                self.bajo[x] = self.bajo[x].min(self.entra[v]);
                continue;
            }
            hijos += 1;
            self.baja(red, v, false);
            self.bajo[x] = self.bajo[x].min(self.bajo[v]);
            if !es_raiz && self.bajo[v] >= self.entra[x] {
                self.critico[x] = true; // v no puede saltarse a x
            }
        }
        if es_raiz && hijos > 1 {
            self.critico[x] = true; // la raíz une varias ramas
        }
    }
}

fn puntos(red: &[Vec<usize>]) -> Vec<usize> {
    let n = red.len();
    let mut b = Busqueda { entra: vec![0; n], bajo: vec![0; n], critico: vec![false; n], reloj: 0 };
    for x in 0..n {
        if b.entra[x] == 0 {
            b.baja(red, x, true);
        }
    }
    (0..n).filter(|&x| b.critico[x]).collect()
}
// @fin

fn main() {
    let g = vec![vec![1, 2], vec![0, 2, 3], vec![0, 1], vec![1, 4, 5], vec![3, 5], vec![3, 4, 6], vec![5]];
    println!("{}", puntos(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
