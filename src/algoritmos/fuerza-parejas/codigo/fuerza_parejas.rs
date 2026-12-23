// @mostrar
fn pareja(numeros: &[i32], objetivo: i32) -> Vec<i32> {
    for (i, a) in numeros.iter().enumerate() {
        for b in &numeros[i + 1..] {
            if a + b == objetivo {
                return vec![*a, *b]; // solo hacia la derecha: sin repetir parejas
            }
        }
    }
    vec![] // se probaron todas: no existe
}
// @fin

fn main() {
    let xs = [2, 9, 5, 1, 7, 4];
    println!("{}", pareja(&xs, 12).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
