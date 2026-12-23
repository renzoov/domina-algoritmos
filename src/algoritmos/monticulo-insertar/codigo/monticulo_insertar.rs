// @mostrar
struct Monticulo {
    datos: Vec<i32>,
}

impl Monticulo {
    fn nuevo() -> Self {
        Self { datos: vec![] }
    }

    fn meter(&mut self, x: i32) {
        self.datos.push(x); // al final, para no dejar huecos
        let mut i = self.datos.len() - 1;
        while i > 0 {
            let padre = (i - 1) / 2;
            if self.datos[padre] <= self.datos[i] {
                break; // ya está en su sitio
            }
            self.datos.swap(i, padre);
            i = padre;
        }
    }
}
// @fin

fn main() {
    let mut m = Monticulo::nuevo();
    m.meter(5);
    m.meter(9);
    m.meter(4);
    m.meter(1);
    m.meter(2);
    println!("{}", m.datos.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
