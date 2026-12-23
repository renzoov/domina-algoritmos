// @mostrar
fn horas_con(pilas: &[u32], k: u32) -> u32 {
    pilas.iter().map(|p| p.div_ceil(k)).sum()
}

fn platos_por_hora(pilas: &[u32], horas: u32) -> u32 {
    let (mut izq, mut der) = (1, *pilas.iter().max().unwrap());
    while izq <= der {
        let k = izq + (der - izq) / 2;
        if horas_con(pilas, k) <= horas {
            der = k - 1; // llega: prueba con menos
        } else {
            izq = k + 1; // no llega: hace falta más
        }
    }
    izq
}
// @fin

fn main() {
    let pilas = [3, 6, 7, 10];
    println!("{}", platos_por_hora(&pilas, 8));
    println!("{}", platos_por_hora(&pilas, 4));
}
