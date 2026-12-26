// @mostrar
fn redondea(tonos: &[i32], paso: i32) -> Vec<i32> {
    tonos.iter().map(|x| (x + paso / 2) / paso * paso).collect() // al múltiplo más cercano
}

fn mayor_error(a: &[i32], b: &[i32]) -> i32 {
    a.iter().zip(b).map(|(x, y)| (x - y).abs()).max().unwrap_or(0)
}
// @fin

fn main() {
    let tonos = [98, 101, 97, 103, 180, 184, 181, 186];
    let nuevos = redondea(&tonos, 32);
    println!("{}", nuevos.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", mayor_error(&tonos, &nuevos));
}
