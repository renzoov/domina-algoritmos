use std::time::{Duration, Instant};

// @mostrar
fn medir(mut tarea: impl FnMut(), veces: u32) -> Duration {
    let mut mejor = Duration::MAX;
    for _ in 0..veces {
        let inicio = Instant::now();
        tarea();
        mejor = mejor.min(inicio.elapsed());
    }
    mejor
}
// @fin

fn main() {
    let mut total: u64 = 0;
    let tiempo = medir(|| for i in 0..100_000 { total = std::hint::black_box(total + i); }, 5);
    println!("{}", if tiempo < Duration::from_secs(10) { "medido" } else { "error" });
}
