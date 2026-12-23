// @mostrar
fn voraz(monte: &[i32]) -> i32 {
    let (mut i, mut total) = (0, monte[0]); // los hijos de i son 2i + 1 y 2i + 2
    while 2 * i + 2 < monte.len() {
        let (izq, der) = (2 * i + 1, 2 * i + 2);
        i = if monte[izq] >= monte[der] { izq } else { der }; // el mayor de los dos que ve
        total += monte[i];
    }
    total
}

fn mejor(monte: &[i32], i: usize) -> i32 {
    if i >= monte.len() {
        return 0; // prueba los dos lados hasta el final
    }
    monte[i] + mejor(monte, 2 * i + 1).max(mejor(monte, 2 * i + 2))
}
// @fin

fn main() {
    let xs = [5, 9, 4, 1, 2, 3, 20];
    println!("{}", voraz(&xs));
    println!("{}", mejor(&xs, 0));
}
