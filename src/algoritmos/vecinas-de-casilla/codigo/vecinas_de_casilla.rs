// @mostrar
const PASOS: [(i32, i32); 4] = [(-1, 0), (1, 0), (0, -1), (0, 1)]; // arriba, abajo, izquierda, derecha

fn vecinas(filas: i32, columnas: i32, f: i32, c: i32) -> Vec<i32> {
    PASOS
        .iter()
        .map(|(df, dc)| (f + df, c + dc))
        .filter(|(x, y)| (0..filas).contains(x) && (0..columnas).contains(y)) // ¿dentro?
        .map(|(x, y)| x * columnas + y)
        .collect()
}
// @fin

fn main() {
    println!("{}", vecinas(4, 5, 1, 2).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", vecinas(4, 5, 0, 0).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
