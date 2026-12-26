// @mostrar
type Rato = (i32, i32);

fn inserta(ratos: &[Rato], (mut desde, mut hasta): Rato) -> Vec<Rato> {
    let antes = ratos.partition_point(|r| r.1 < desde); // acaban antes: iguales
    let mut i = antes;
    while i < ratos.len() && ratos[i].0 <= hasta { // se tocan: se pegan al nuevo
        desde = desde.min(ratos[i].0);
        hasta = hasta.max(ratos[i].1);
        i += 1;
    }
    [&ratos[..antes], &[(desde, hasta)], &ratos[i..]].concat() // empiezan después: iguales
}
// @fin

fn main() {
    let r = inserta(&[(1, 2), (3, 5), (6, 7), (8, 10), (12, 16)], (4, 8));
    println!("{}", r.iter().map(|(a, b)| format!("{a}-{b}")).collect::<Vec<_>>().join(" "));
}
