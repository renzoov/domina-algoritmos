// @mostrar
fn tabla_z(t: &[u8]) -> Vec<usize> {
    let n = t.len();
    let mut z = vec![0; n];
    z[0] = n;
    let (mut izq, mut der) = (0, 0); // el tramo conocido que llega más lejos: [izq, der)
    for i in 1..n {
        if i < der {
            z[i] = (der - i).min(z[i - izq]); // se copia lo que ya se sabe
        }
        while i + z[i] < n && t[z[i]] == t[i + z[i]] {
            z[i] += 1; // se compara solo lo nuevo
        }
        if i + z[i] > der {
            (izq, der) = (i, i + z[i]);
        }
    }
    z
}
// @fin

fn main() {
    let z: Vec<String> = tabla_z(b"ABABCABAB").iter().map(|x| x.to_string()).collect();
    println!("{}", z.join(" "));
}
