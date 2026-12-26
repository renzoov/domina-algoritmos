// @mostrar
type Punto = (i64, i64);

fn lado(a: Punto, b: Punto, c: Punto) -> i64 { // 1 izquierda, -1 derecha, 0 en la recta
    ((b.0 - a.0) * (c.1 - a.1) - (b.1 - a.1) * (c.0 - a.0)).signum()
}

fn dentro(a: Punto, b: Punto, p: Punto) -> bool { // p ya está en la recta: ¿cae entre a y b?
    (a.0.min(b.0)..=a.0.max(b.0)).contains(&p.0) && (a.1.min(b.1)..=a.1.max(b.1)).contains(&p.1)
}

fn se_cruzan(a: Punto, b: Punto, c: Punto, d: Punto) -> bool {
    let (l1, l2, l3, l4) = (lado(a, b, c), lado(a, b, d), lado(c, d, a), lado(c, d, b));
    if l1 != l2 && l3 != l4 {
        return true; // cada uno separa las puntas del otro
    }
    (l1 == 0 && dentro(a, b, c)) || (l2 == 0 && dentro(a, b, d))
        || (l3 == 0 && dentro(c, d, a)) || (l4 == 0 && dentro(c, d, b))
}
// @fin

fn main() {
    let di = |v| if v { "si" } else { "no" };
    println!("{} {} {}", di(se_cruzan((0, 0), (6, 4), (1, 4), (5, 0))), di(se_cruzan((0, 0), (2, 4), (3, 0), (6, 1))), di(se_cruzan((0, 0), (4, 2), (4, 2), (6, 0))));
}
