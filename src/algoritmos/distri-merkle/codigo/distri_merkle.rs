// @mostrar
fn mezcla(texto: &str) -> u64 { // de juguete: en serio se usa SHA-256
    texto.bytes().fold(2026, |h, letra| (h * 48271 + letra as u64) % 2147483647)
}

fn arbol(bloques: &str) -> Vec<Vec<u64>> {
    let mut niveles: Vec<Vec<u64>> = vec![bloques.split(' ').map(mezcla).collect()]; // abajo, un hash por bloque
    while niveles[niveles.len() - 1].len() > 1 {
        let sube = niveles[niveles.len() - 1].chunks(2).map(|p| mezcla(&format!("{},{}", p[0], p[p.len() - 1]))).collect();
        niveles.push(sube);
    }
    niveles // arriba, uno solo: la raíz
}

fn distintos(a: &[Vec<u64>], b: &[Vec<u64>], nivel: usize, i: usize) -> Vec<usize> {
    if a[nivel].get(i) == b[nivel].get(i) {
        return vec![]; // iguales: no hace falta mirar debajo
    }
    if nivel == 0 {
        return vec![i];
    }
    [distintos(a, b, nivel - 1, 2 * i), distintos(a, b, nivel - 1, 2 * i + 1)].concat()
}
// @fin

fn main() {
    let a = arbol("pan sal sol mar luz pez rio uva");
    let b = arbol("pan sal sol mar luz pes rio uva");
    println!("{}", if a.last() == b.last() { "si" } else { "no" });
    println!("{}", distintos(&a, &b, a.len() - 1, 0).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
