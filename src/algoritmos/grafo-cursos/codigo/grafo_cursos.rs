// @mostrar
use std::collections::HashSet;

fn necesarios(n: usize, requisitos: &[(usize, usize)]) -> Option<Vec<HashSet<usize>>> {
    let (mut abre, mut faltan) = (vec![vec![]; n], vec![0; n]); // qué cursos abre cada uno
    for &(antes, despues) in requisitos {
        abre[antes].push(despues);
        faltan[despues] += 1;
    }
    let mut previos = vec![HashSet::new(); n]; // todo lo que hace falta para cada uno
    let mut listos: Vec<usize> = (0..n).filter(|&c| faltan[c] == 0).collect();
    let mut i = 0;
    while i < listos.len() { // la lista crece mientras se recorre
        let c = listos[i];
        i += 1;
        let mut hereda = previos[c].clone();
        hereda.insert(c); // lo de c, y el propio c
        for &d in &abre[c] {
            previos[d].extend(&hereda);
            faltan[d] -= 1;
            if faltan[d] == 0 {
                listos.push(d);
            }
        }
    }
    (listos.len() == n).then_some(previos) // None: se piden en círculo
}
// @fin

fn main() {
    let p = necesarios(5, &[(0, 1), (1, 3), (0, 2), (3, 4)]).unwrap();
    let texto = |a: usize, b: usize| if p[b].contains(&a) { "si" } else { "no" };
    println!("{} {}", texto(0, 4), texto(2, 4));
}
