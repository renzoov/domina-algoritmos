// @mostrar
struct Matriz {
    m: Vec<Vec<bool>>, // una fila por nodo
}

impl Matriz {
    fn nuevo(n: usize) -> Self {
        Self { m: vec![vec![false; n]; n] }
    }

    fn une(&mut self, a: usize, b: usize) {
        self.m[a][b] = true; // en los dos sentidos
        self.m[b][a] = true;
    }

    fn hay(&self, a: usize, b: usize) -> bool {
        self.m[a][b]
    }

    fn grado(&self, a: usize) -> usize {
        self.m[a].iter().filter(|&&x| x).count() // hay que mirar la fila entera
    }
}
// @fin

fn main() {
    let mut g = Matriz::nuevo(5);
    g.une(0, 1);
    g.une(0, 2);
    g.une(1, 2);
    g.une(1, 3);
    g.une(3, 4);
    println!("{}", if g.hay(1, 3) { "si" } else { "no" });
    println!("{}", if g.hay(1, 4) { "si" } else { "no" });
    println!("{}", g.grado(1));
}
