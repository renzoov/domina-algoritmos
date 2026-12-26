// @mostrar
fn mezcla(texto: &str) -> u64 { // un hash de 31 bits, bien revuelto
    let mut h = 2026;
    for letra in texto.bytes() {
        h = (h * 48271 + letra as u64) % 2147483647;
    }
    for _ in 0..3 {
        h = (h ^ (h >> 15)) * 48271 % 2147483647;
    }
    h
}

fn distintos(visitas: impl Iterator<Item = String>, m: usize) -> u64 {
    let mut racha = vec![0u32; m];
    for v in visitas {
        let h = mezcla(&v);
        let (grupo, resto) = (h as usize % m, h / m as u64);
        let r = (1 + resto.trailing_zeros()).min(24); // ceros seguidos al final, más uno
        racha[grupo] = racha[grupo].max(r); // solo se guarda la mejor racha
    }
    let n = m as f64;
    let mut total = 0.7183 * n * n / racha.iter().map(|&r| 0.5f64.powi(r as i32)).sum::<f64>();
    let vacios = racha.iter().filter(|&&r| r == 0).count();
    if total <= 2.5 * n && vacios > 0 {
        total = n * (n / vacios as f64).ln(); // con pocos, se cuentan los grupos vacíos
    }
    total.round() as u64
}
// @fin

fn main() {
    let haz = |n: u32| (0..2 * n).map(move |i| format!("visita{}", i % n));
    println!("{} {}", distintos(haz(1000), 256), distintos(haz(20000), 256));
}
