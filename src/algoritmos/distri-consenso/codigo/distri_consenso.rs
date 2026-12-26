// @mostrar
fn gana(apuntes: &[u32], candidato: usize) -> bool { // cada uno vota solo a quien sabe tanto como él
    let votos = apuntes.iter().filter(|&&suyos| apuntes[candidato] >= suyos).count();
    votos > apuntes.len() / 2 // más de la mitad
}

fn definitivos(apuntes: &[u32]) -> u32 { // los que ya tiene la mayoría
    let mut orden = apuntes.to_vec();
    orden.sort_by(|a, b| b.cmp(a));
    orden[orden.len() / 2]
}
// @fin

fn main() {
    let apuntes = [5, 5, 4, 3, 3];
    println!("{}", [0, 4].map(|c| if gana(&apuntes, c) { "si" } else { "no" }).join(" "));
    println!("{}", definitivos(&apuntes));
}
