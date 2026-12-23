// @mostrar
fn distancias(n: usize, aristas: &[(usize, usize, i32)], inicio: usize) -> Vec<i32> {
    const INFINITO: i32 = i32::MAX;
    let mut dist = vec![INFINITO; n];
    dist[inicio] = 0;
    for _ronda in 0..n {
        let mut cambia = false;
        for &(a, b, peso) in aristas {
            if dist[a] != INFINITO && dist[a] + peso < dist[b] {
                dist[b] = dist[a] + peso;
                cambia = true;
            }
        }
        if !cambia {
            return dist; // una ronda sin mejoras: terminado
        }
    }
    vec![] // mejora en la ronda n: hay un ciclo negativo
}
// @fin

fn main() {
    let a = vec![(1, 3, 2), (2, 1, -3), (0, 1, 4), (0, 2, 5)];
    println!("{}", distancias(4, &a, 0).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
