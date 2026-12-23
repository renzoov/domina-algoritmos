// @mostrar
struct Monticulo {
    datos: Vec<i32>,
}

impl Monticulo {
    fn nuevo(datos: &[i32]) -> Self {
        Self { datos: datos.to_vec() } // ya cumple la regla
    }

    fn sacar(&mut self) -> i32 {
        let menor = self.datos.swap_remove(0); // el último tapa el hueco
        self.hundir(0);
        menor
    }

    fn hundir(&mut self, mut i: usize) {
        let d = &mut self.datos;
        while 2 * i + 1 < d.len() {
            let mut h = 2 * i + 1;
            if h + 1 < d.len() && d[h + 1] < d[h] {
                h += 1; // el menor de los dos hijos
            }
            if d[i] <= d[h] {
                break;
            }
            d.swap(i, h);
            i = h;
        }
    }
}
// @fin

fn main() {
    let mut m = Monticulo::nuevo(&[1, 4, 2, 9, 5, 7, 3]);
    println!("{}", m.sacar());
    println!("{}", m.sacar());
    println!("{}", m.sacar());
    println!("{}", m.datos.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
