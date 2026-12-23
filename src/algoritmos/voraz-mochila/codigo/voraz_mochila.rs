// @mostrar
fn llena(sacos: &[Vec<u32>], mut caben: u32) -> u32 {
    let mut orden = sacos.to_vec(); // cada saco: [valor, kilos]
    orden.sort_by_key(|s| std::cmp::Reverse(s[0] * 1000 / s[1])); // más valor por kilo, antes
    let mut total = 0;
    for s in orden {
        let lleva = s[1].min(caben); // entero, o el trozo que quepa
        total += s[0] * lleva / s[1]; // aquí sale exacto
        caben -= lleva;
    }
    total
}
// @fin

fn main() {
    let xs = vec![vec![50, 5], vec![40, 2], vec![18, 6], vec![60, 4]];
    println!("{}", llena(&xs, 10));
}
