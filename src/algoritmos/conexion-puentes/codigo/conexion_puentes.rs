// @mostrar
#[derive(Default)]
struct Busqueda {
    entra: Vec<u32>,
    bajo: Vec<u32>,
    reloj: u32,
    encontrados: Vec<String>,
}

impl Busqueda {
    fn baja(&mut self, red: &[Vec<usize>], x: usize, padre: Option<usize>) {
        self.reloj += 1;
        self.entra[x] = self.reloj;
        self.bajo[x] = self.reloj;
        for &v in &red[x] {
            if Some(v) == padre {
                continue; // la arista por la que se llegó
            }
            if self.entra[v] != 0 {
                self.bajo[x] = self.bajo[x].min(self.entra[v]); // otro camino hacia arriba
                continue;
            }
            self.baja(red, v, Some(x));
            self.bajo[x] = self.bajo[x].min(self.bajo[v]);
            if self.bajo[v] > self.entra[x] {
                self.encontrados.push(format!("{x}-{v}")); // no se sube ni hasta x
            }
        }
    }
}

fn puentes(red: &[Vec<usize>]) -> Vec<String> {
    let n = red.len();
    let mut b = Busqueda { entra: vec![0; n], bajo: vec![0; n], ..Default::default() };
    for x in 0..n {
        if b.entra[x] == 0 {
            b.baja(red, x, None);
        }
    }
    b.encontrados
}
// @fin

fn main() {
    let g = vec![vec![1, 2], vec![0, 2, 3], vec![0, 1], vec![1, 4, 5], vec![3, 5], vec![3, 4, 6], vec![5]];
    println!("{}", puentes(&g).join(" "));
}
