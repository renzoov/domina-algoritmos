// @mostrar
type Punto = (i64, i64);

fn cruz(a: Punto, b: Punto, c: Punto) -> i64 {
    (b.0 - a.0) * (c.1 - a.1) - (b.1 - a.1) * (c.0 - a.0)
}

fn media(orden: impl Iterator<Item = Punto>) -> Vec<Punto> {
    let mut m: Vec<Punto> = vec![];
    for p in orden {
        while m.len() > 1 && cruz(m[m.len() - 2], m[m.len() - 1], p) <= 0 {
            m.pop(); // el último se quedaba hacia dentro
        }
        m.push(p);
    }
    m.pop(); // la punta la pone la otra media
    m
}

fn envolvente(puntos: &[Punto]) -> Vec<Punto> {
    let mut ps = puntos.to_vec();
    ps.sort(); // de izquierda a derecha
    if ps.len() < 3 {
        return ps;
    }
    let mut sale = media(ps.iter().copied()); // la de abajo
    sale.extend(media(ps.iter().rev().copied())); // y la de arriba
    sale
}
// @fin

fn main() {
    let r = envolvente(&[(0, 1), (1, 4), (2, 0), (2, 2), (4, 2), (5, 4), (6, 1)]);
    println!("{}", r.iter().map(|(x, y)| format!("{x},{y}")).collect::<Vec<_>>().join(" "));
}
