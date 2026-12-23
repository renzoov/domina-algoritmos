// @mostrar
fn particion(lista: &mut [i32]) -> usize {
    let ultimo = lista.len() - 1;
    lista.swap(ultimo / 2, ultimo); // el pivote, del medio al final
    let mut i = 0;
    for j in 0..ultimo {
        if lista[j] < lista[ultimo] {
            lista.swap(i, j);
            i += 1;
        }
    }
    lista.swap(i, ultimo);
    i
}

fn k_menor(lista: &mut [i32], k: usize) -> i32 {
    let p = particion(lista);
    if p == k - 1 {
        lista[p]
    } else if p < k - 1 {
        k_menor(&mut lista[p + 1..], k - p - 1) // está a la derecha
    } else {
        k_menor(&mut lista[..p], k) // está a la izquierda
    }
}
// @fin

fn main() {
    println!("{}", k_menor(&mut [6, 2, 8, 1, 7, 3, 4], 3));
    println!("{}", k_menor(&mut [6, 2, 8, 1, 7, 3, 4], 6));
}
