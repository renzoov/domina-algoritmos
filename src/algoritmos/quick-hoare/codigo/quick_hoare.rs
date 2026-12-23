// @mostrar
fn particion(lista: &mut [i32]) -> usize {
    let pivote = lista[(lista.len() - 1) / 2];
    let (mut i, mut j) = (0, lista.len() - 1);
    loop {
        while lista[i] < pivote {
            i += 1;
        }
        while lista[j] > pivote {
            j -= 1;
        }
        if i >= j {
            return j; // el corte va después de j
        }
        lista.swap(i, j);
        i += 1;
        j -= 1;
    }
}

fn ordenar(lista: &mut [i32]) {
    if lista.len() < 2 {
        return;
    }
    let corte = particion(lista) + 1;
    ordenar(&mut lista[..corte]);
    ordenar(&mut lista[corte..]);
}
// @fin

fn main() {
    let mut lista: Vec<i32> = vec![6, 2, 8, 4, 7, 3, 1];
    ordenar(&mut lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
