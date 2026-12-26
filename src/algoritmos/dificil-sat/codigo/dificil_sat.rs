// @mostrar
fn cumple(formula: &[Vec<i32>], valores: &[bool]) -> bool { // cada grupo necesita al menos un acierto
    formula.iter().all(|grupo| grupo.iter().any(|x| valores[x.unsigned_abs() as usize - 1] == (*x > 0)))
}

fn resuelve(n: usize, formula: &[Vec<i32>]) -> Option<Vec<bool>> {
    (0..1 << n) // todas las combinaciones de sí y no
        .map(|m: usize| (0..n).map(|i| m >> i & 1 == 1).collect::<Vec<_>>())
        .find(|valores| cumple(formula, valores))
}
// @fin

fn main() {
    let r = resuelve(4, &[vec![1, 2], vec![-1, 3], vec![-3, 4], vec![-2, 4], vec![-1, -4]]).unwrap();
    println!("{}", r.iter().map(|&v| (v as u8).to_string()).collect::<Vec<_>>().join(" "));
    let hay = resuelve(3, &[vec![1, 2], vec![-1, 3], vec![-2, 3], vec![-3]]).is_some();
    println!("{}", if hay { "si" } else { "no" });
}
