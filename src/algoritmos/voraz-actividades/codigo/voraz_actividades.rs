// @mostrar
fn elige(charlas: &[Vec<u32>]) -> Vec<String> {
    let mut orden = charlas.to_vec();
    orden.sort_by_key(|c| c[1]); // la que antes acaba
    let mut elegidas = vec![];
    let mut libre = 0; // desde cuándo estás libre
    for c in orden {
        if c[0] >= libre {
            elegidas.push(format!("{}-{}", c[0], c[1]));
            libre = c[1];
        }
    }
    elegidas
}
// @fin

fn main() {
    let xs = vec![vec![0, 6], vec![1, 4], vec![4, 8], vec![7, 9], vec![5, 11], vec![8, 12]];
    println!("{}", elige(&xs).join(" "));
}
