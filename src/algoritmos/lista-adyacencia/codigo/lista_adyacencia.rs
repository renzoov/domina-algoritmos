// @mostrar
struct Red {
    v: Vec<Vec<usize>>, // una lista por nodo
}

impl Red {
    fn nuevo(n: usize) -> Self {
        Self { v: vec![vec![]; n] }
    }

    fn une(&mut self, a: usize, b: usize) {
        self.v[a].push(b); // en los dos sentidos
        self.v[b].push(a);
    }

    fn vecinos(&self, a: usize) -> &[usize] {
        &self.v[a] // ya están juntos
    }
}
// @fin

fn main() {
    let mut g = Red::nuevo(5);
    g.une(0, 1);
    g.une(0, 2);
    g.une(1, 2);
    g.une(1, 3);
    g.une(3, 4);
    println!("{}", g.vecinos(1).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", g.vecinos(4).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
