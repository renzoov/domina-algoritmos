// @mostrar
type P = (i32, i32);

fn tramo(p: P, q: P) -> i32 { // calles en cuadrícula
    (p.0 - q.0).abs() + (p.1 - q.1).abs()
}

fn largo(ruta: &[P]) -> i32 { // ida y vuelta
    (0..ruta.len()).map(|i| tramo(ruta[i], ruta[(i + 1) % ruta.len()])).sum()
}

fn a_la_mas_cercana(mut quedan: Vec<P>) -> Vec<P> {
    let mut ruta = vec![quedan.remove(0)];
    while !quedan.is_empty() {
        let ultima = ruta[ruta.len() - 1];
        let i = (0..quedan.len()).min_by_key(|&i| tramo(ultima, quedan[i])).unwrap();
        ruta.push(quedan.remove(i));
    }
    ruta
}

fn mejora(mut ruta: Vec<P>) -> Vec<P> {
    let mut sigue = true;
    while sigue { // hasta que ningún cambio ayude
        sigue = false;
        for i in 1..ruta.len() - 1 {
            for j in i + 1..ruta.len() {
                let mut otra = ruta.clone();
                otra[i..=j].reverse(); // un trozo, al revés
                if largo(&otra) < largo(&ruta) {
                    ruta = otra;
                    sigue = true;
                }
            }
        }
    }
    ruta
}
// @fin

fn main() {
    let ruta = a_la_mas_cercana(vec![(4, 4), (9, 3), (5, 1), (0, 2), (3, 1), (6, 2), (6, 1), (5, 0)]);
    println!("{} {}", largo(&ruta), largo(&mejora(ruta.clone())));
}
