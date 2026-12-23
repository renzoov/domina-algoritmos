// @mostrar
fn buscar(lista: &[i32], x: i32) -> Option<usize> {
    let (mut izq, mut der) = (0, lista.len()); // der no se incluye
    while izq < der {
        let medio = izq + (der - izq) / 2;
        if lista[medio] == x {
            return Some(medio);
        }
        let a_la_izquierda = if lista[izq] <= lista[medio] {
            lista[izq] <= x && x < lista[medio] // izquierda en orden
        } else {
            !(lista[medio] < x && x <= lista[der - 1]) // derecha en orden
        };
        if a_la_izquierda {
            der = medio;
        } else {
            izq = medio + 1;
        }
    }
    None
}
// @fin

fn main() {
    let lista = [30, 40, 50, 60, 5, 10, 20];
    println!("{}", buscar(&lista, 10).unwrap());
    println!("{}", buscar(&lista, 7).map_or(-1, |i| i as i32));
}
