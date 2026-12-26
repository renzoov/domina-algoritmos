// @mostrar
fn dias(temperaturas: &[i32]) -> Vec<usize> {
    let mut espera = vec![0; temperaturas.len()];
    for i in (0..temperaturas.len().saturating_sub(1)).rev() { // de atrás hacia delante
        let mut j = i + 1;
        while temperaturas[j] <= temperaturas[i] && espera[j] > 0 {
            j += espera[j]; // salta a uno más cálido que j
        }
        if temperaturas[j] > temperaturas[i] {
            espera[i] = j - i;
        }
    }
    espera
}
// @fin

fn main() {
    println!("{}", dias(&[20, 18, 19, 23, 21, 24]).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
