// @mostrar
fn salas(reuniones: &[(i32, i32)]) -> usize {
    let (mut empiezan, mut acaban): (Vec<i32>, Vec<i32>) = reuniones.iter().copied().unzip();
    empiezan.sort_unstable();
    acaban.sort_unstable(); // cada lista por su lado
    let (mut hacen_falta, mut libre) = (0, 0);
    for hora in empiezan {
        if hora >= acaban[libre] {
            libre += 1; // una ya ha acabado: se usa su sala
        } else {
            hacen_falta += 1; // todas ocupadas: una más
        }
    }
    hacen_falta
}
// @fin

fn main() {
    println!("{}", salas(&[(9, 12), (9, 10), (10, 11), (11, 13), (11, 12)]));
}
