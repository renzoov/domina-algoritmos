// @mostrar
type Matriz = Vec<Vec<i64>>;

fn por_vector(m: &Matriz, v: &[i64]) -> Vec<i64> { // solo n × n pasos
    m.iter().map(|fila| fila.iter().zip(v).map(|(a, x)| a * x).sum()).collect()
}

fn parece_bien(a: &Matriz, b: &Matriz, c: &Matriz, pruebas: u32) -> bool { // ¿a × b = c?
    let mut semilla: i64 = 2026;
    for _ in 0..pruebas {
        let r: Vec<i64> = c
            .iter()
            .map(|_| {
                semilla = semilla * 48271 % 2147483647;
                semilla / 1000 % 2 // un 0 o un 1 al azar
            })
            .collect();
        if por_vector(a, &por_vector(b, &r)) != por_vector(c, &r) {
            return false; // seguro que está mal
        }
    }
    true // casi seguro que está bien
}
// @fin

fn main() {
    let a = vec![vec![1, 2, 0], vec![3, 1, 4], vec![0, 5, 2]];
    let b = vec![vec![2, 1, 3], vec![0, 4, 1], vec![1, 2, 2]];
    let bien = vec![vec![2, 9, 5], vec![10, 15, 18], vec![2, 24, 9]];
    let mal = vec![vec![2, 9, 5], vec![10, 15, 18], vec![2, 24, 8]];
    let di = |v| if v { "si" } else { "no" };
    println!("{} {}", di(parece_bien(&a, &b, &bien, 20)), di(parece_bien(&a, &b, &mal, 20)));
}
