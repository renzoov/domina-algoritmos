// @mostrar
fn lenta(xs: &[i32]) -> i32 {
    let mut mejor = i32::MIN; // la mayor suma de dos: prueba todas las parejas
    for i in 0..xs.len() {
        for j in 0..i {
            mejor = mejor.max(xs[i] + xs[j]);
        }
    }
    mejor
}

fn rapida(xs: &[i32]) -> i32 {
    let (mut primero, mut segundo) = (0, 0); // se queda con los dos mayores. Tiene un fallo
    for &x in xs {
        if x > primero {
            (primero, segundo) = (x, primero);
        } else if x > segundo {
            segundo = x;
        }
    }
    primero + segundo
}

fn busca_fallo() -> Vec<i32> {
    for a in -1..=2 {
        for b in -1..=2 {
            for xs in [vec![a, b], vec![a, b, 0], vec![a, b, 1]] {
                if lenta(&xs) != rapida(&xs) {
                    return xs; // todos los casos pequeños, en orden
                }
            }
        }
    }
    vec![]
}
// @fin

fn main() {
    println!("{}", busca_fallo().iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
