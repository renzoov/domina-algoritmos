// @mostrar
use std::collections::HashMap;

type Punto = (i64, i64);

fn casilla(p: Punto, mejor: i64) -> Punto { // el lado es la mejor distancia hasta ahora
    if mejor == i64::MAX {
        return (0, 0);
    }
    let lado = (mejor as f64).sqrt();
    ((p.0 as f64 / lado).floor() as i64, (p.1 as f64 / lado).floor() as i64)
}

fn mas_cercanos(puntos: &[Punto]) -> i64 { // conviene barajarlos antes
    let mut mejor = i64::MAX;
    let mut rejilla: HashMap<Punto, Vec<Punto>> = HashMap::new();
    for (i, &p) in puntos.iter().enumerate() {
        let (cx, cy) = casilla(p, mejor);
        let mut d = mejor;
        for x in cx - 1..=cx + 1 {
            for y in cy - 1..=cy + 1 {
                for q in rejilla.get(&(x, y)).into_iter().flatten() {
                    d = d.min((p.0 - q.0).pow(2) + (p.1 - q.1).pow(2));
                }
            }
        }
        if d == 0 {
            return 0; // dos en el mismo sitio
        }
        if d < mejor { // mejora: rejilla nueva, más fina
            mejor = d;
            rejilla.clear();
            for &q in &puntos[..i] {
                rejilla.entry(casilla(q, mejor)).or_default().push(q);
            }
        }
        rejilla.entry(casilla(p, mejor)).or_default().push(p);
    }
    mejor
}
// @fin

fn main() {
    println!("{}", mas_cercanos(&[(1, 1), (8, 6), (3, 7), (7, 1), (4, 4), (5, 3), (9, 9)]));
}
