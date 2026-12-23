// @mostrar
fn grupos(numeros: &[i32], meta: i32) -> [i32; 2] {
    probar(numeros, meta, 0, numeros.iter().sum()) // todos positivos
}

fn probar(quedan: &[i32], meta: i32, suma: i32, resto: i32) -> [i32; 2] {
    if suma == meta {
        return [1, 1];
    }
    if suma > meta || suma + resto < meta {
        return [0, 1]; // se pasó, o ya no llega: se corta
    }
    let x = quedan[0];
    let con = probar(&quedan[1..], meta, suma + x, resto - x);
    let sin = probar(&quedan[1..], meta, suma, resto - x);
    [con[0] + sin[0], con[1] + sin[1] + 1] // hallados y nodos
}
// @fin

fn main() {
    let xs = [7, 5, 4, 2];
    println!("{}", grupos(&xs, 9).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
