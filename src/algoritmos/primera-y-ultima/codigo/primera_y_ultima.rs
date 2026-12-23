// @mostrar
// Los límites van de izq (incluido) a der (sin incluir): usize no baja de 0
fn extremo(lista: &[i32], x: i32, hacia_izquierda: bool) -> Option<usize> {
    let (mut izq, mut der, mut respuesta) = (0, lista.len(), None);
    while izq < der {
        let medio = izq + (der - izq) / 2;
        if lista[medio] == x {
            respuesta = Some(medio); // se anota y se sigue
        }
        if lista[medio] < x || (lista[medio] == x && !hacia_izquierda) {
            izq = medio + 1;
        } else {
            der = medio;
        }
    }
    respuesta
}
// @fin

fn main() {
    let lista = [1, 3, 3, 3, 3, 5, 8, 9];
    println!("{}", extremo(&lista, 3, true).unwrap());
    println!("{}", extremo(&lista, 3, false).unwrap());
}
