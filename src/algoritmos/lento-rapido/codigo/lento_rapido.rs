// @mostrar
// Con Box no puede haber ciclos: cada nodo tiene un solo dueño.
// Aquí las flechas son posiciones; siguiente[i] dice quién va después de i.
fn mitad(siguiente: &[Option<usize>], inicio: usize) -> usize {
    let (mut lento, mut rapido) = (inicio, inicio);
    while let Some(uno) = siguiente[rapido] {
        lento = siguiente[lento].unwrap();
        match siguiente[uno] {
            Some(dos) => rapido = dos,
            None => break,
        }
    }
    lento
}

fn hay_ciclo(siguiente: &[Option<usize>], inicio: usize) -> bool {
    let (mut lento, mut rapido) = (inicio, inicio);
    while let Some(uno) = siguiente[rapido] {
        lento = siguiente[lento].unwrap();
        match siguiente[uno] {
            Some(dos) => rapido = dos,
            None => return false,
        }
        if lento == rapido {
            return true;
        }
    }
    false
}
// @fin

fn main() {
    let valores = [1, 2, 3, 4, 5];
    let mut siguiente = vec![Some(1), Some(2), Some(3), Some(4), None];
    println!("{}", valores[mitad(&siguiente, 0)]);
    println!("{}", hay_ciclo(&siguiente, 0) as i32);
    siguiente[4] = Some(2);
    println!("{}", hay_ciclo(&siguiente, 0) as i32);
}
