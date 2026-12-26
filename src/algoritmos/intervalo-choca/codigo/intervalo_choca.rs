// @mostrar
type Cita = (i32, i32);

fn primer_choque(mut citas: Vec<Cita>) -> Option<(Cita, Cita)> {
    citas.sort_unstable(); // por la hora de empezar
    let mut vecinas = citas.windows(2); // basta con las vecinas
    vecinas.find(|v| v[1].0 < v[0].1).map(|v| (v[0], v[1])) // empieza antes de que acabe la otra
}
// @fin

fn main() {
    match primer_choque(vec![(9, 10), (13, 15), (10, 12), (14, 16), (17, 18)]) {
        Some((a, b)) => println!("{}-{} {}-{}", a.0, a.1, b.0, b.1),
        None => println!("ninguna"),
    }
}
