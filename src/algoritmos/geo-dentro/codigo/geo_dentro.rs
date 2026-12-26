// @mostrar
type Punto = (f64, f64);

fn dentro(figura: &[Punto], p: Punto) -> bool {
    let mut esta = false;
    let mut a = figura[figura.len() - 1];
    for &b in figura { // cada lado, de a hasta b
        if (a.1 > p.1) != (b.1 > p.1) { // el lado pasa por la altura del punto
            let corte = a.0 + (p.1 - a.1) * (b.0 - a.0) / (b.1 - a.1);
            if p.0 < corte {
                esta = !esta; // un cruce a la derecha
            }
        }
        a = b;
    }
    esta
}
// @fin

fn main() {
    let u = [(0.0, 0.0), (6.0, 0.0), (6.0, 5.0), (4.0, 5.0), (4.0, 2.0), (2.0, 2.0), (2.0, 5.0), (0.0, 5.0)];
    let di = |v| if v { "si" } else { "no" };
    println!("{} {} {}", di(dentro(&u, (1.0, 3.0))), di(dentro(&u, (3.0, 4.0))), di(dentro(&u, (7.0, 1.0))));
}
