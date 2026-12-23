// @mostrar
fn une(ratos: &[Vec<u32>]) -> Vec<String> {
    let mut orden = ratos.to_vec();
    orden.sort(); // por su inicio
    let mut unidos: Vec<Vec<u32>> = vec![];
    for r in orden {
        match unidos.last_mut() {
            Some(ultimo) if r[0] <= ultimo[1] => ultimo[1] = ultimo[1].max(r[1]), // se pega al último
            _ => unidos.push(r), // hay un hueco: rato nuevo
        }
    }
    unidos.iter().map(|r| format!("{}-{}", r[0], r[1])).collect()
}
// @fin

fn main() {
    let xs = vec![vec![8, 10], vec![1, 3], vec![4, 5], vec![14, 16], vec![2, 6], vec![9, 12]];
    println!("{}", une(&xs).join(" "));
}
