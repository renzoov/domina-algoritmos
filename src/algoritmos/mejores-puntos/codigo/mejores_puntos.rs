// @mostrar
type Punto = (i32, i32);

fn cercanos(puntos: &[Punto], k: usize) -> Vec<Punto> {
    let lejos = |p: Punto| p.0 * p.0 + p.1 * p.1; // sin raíz: el orden es el mismo
    let mut ps = puntos.to_vec();
    let (mut desde, mut hasta) = (0, ps.len()); // hasta no se incluye
    while hasta - desde > 1 {
        let (pivote, mut corte) = (lejos(ps[hasta - 1]), desde);
        for i in desde..hasta - 1 { // los más cercanos que el pivote, delante
            if lejos(ps[i]) < pivote {
                ps.swap(i, corte);
                corte += 1;
            }
        }
        ps.swap(corte, hasta - 1);
        if corte == k {
            break; // delante quedan justo k
        }
        if corte < k {
            desde = corte + 1;
        } else {
            hasta = corte;
        }
        if desde >= hasta {
            break;
        }
    }
    ps.truncate(k);
    ps
}
// @fin

fn main() {
    let mut r = cercanos(&[(3, 3), (5, -1), (-2, 4), (1, 1), (0, -3)], 2);
    r.sort_unstable();
    println!("{}", r.iter().map(|(x, y)| format!("{x},{y}")).collect::<Vec<_>>().join(" "));
}
