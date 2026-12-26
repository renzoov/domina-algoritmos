// @mostrar
type Rato = (i32, i32);

fn huecos(agendas: &[Vec<Rato>]) -> Vec<Rato> {
    let mut todas = agendas.concat(); // juntas y en orden
    todas.sort_unstable();
    let mut libres = vec![];
    let mut ocupado = todas[0].1; // hasta qué hora hay alguien ocupado
    for (desde, hasta) in todas {
        if desde > ocupado {
            libres.push((ocupado, desde)); // nadie hasta aquí: hueco
        }
        ocupado = ocupado.max(hasta); // el máximo: puede acabar antes
    }
    libres
}
// @fin

fn main() {
    let r = huecos(&[vec![(1, 3), (6, 7)], vec![(2, 4)], vec![(2, 5), (9, 12)]]);
    println!("{}", r.iter().map(|(a, b)| format!("{a}-{b}")).collect::<Vec<_>>().join(" "));
}
