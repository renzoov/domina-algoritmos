// @mostrar
fn mas_gente(visitas: &[(i32, i32)]) -> (i32, i32) {
    let mut cambios: Vec<(i32, i32)> = visitas.iter().flat_map(|&(e, s)| [(e, 1), (s, -1)]).collect();
    cambios.sort_unstable(); // a la misma hora, primero el -1: salen antes
    let (mut dentro, mut mejor, mut cuando) = (0, 0, 0);
    for (hora, x) in cambios {
        dentro += x;
        if dentro > mejor {
            (mejor, cuando) = (dentro, hora);
        }
    }
    (mejor, cuando)
}
// @fin

fn main() {
    let (cuantos, desde) = mas_gente(&[(9, 12), (10, 11), (11, 14), (11, 13), (13, 15)]);
    println!("{cuantos} {desde}");
}
