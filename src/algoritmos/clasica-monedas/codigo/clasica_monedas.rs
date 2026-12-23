// @mostrar
fn minimas(monedas: &[usize], total: usize) -> i32 {
    let imposible = i32::MAX - 1;
    let mut d = vec![0; total + 1];
    for i in 1..=total {
        let posibles = monedas.iter().filter(|&&m| m <= i);
        d[i] = posibles.map(|m| 1 + d[i - m]).min().unwrap_or(imposible).min(imposible);
    }
    if d[total] == imposible { -1 } else { d[total] } // -1 si no se puede
}

fn maneras(monedas: &[usize], total: usize) -> u64 {
    let mut d = vec![0; total + 1];
    d[0] = 1;
    for &m in monedas {
        for i in m..=total {
            d[i] += d[i - m]; // primero las monedas: así 1+3 y 3+1 son la misma
        }
    }
    d[total]
}
// @fin

fn main() {
    let ms = [1, 3, 4];
    println!("{}", minimas(&ms, 6));
    println!("{}", maneras(&ms, 6));
}
