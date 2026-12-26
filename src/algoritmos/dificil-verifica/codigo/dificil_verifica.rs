// @mostrar
fn comprueba(numeros: &[u32], grupo: &[usize], objetivo: u32) -> bool { // rápido: una pasada
    grupo.iter().map(|&i| numeros[i]).sum::<u32>() == objetivo
}

fn busca(numeros: &[u32], objetivo: u32) -> (Option<Vec<usize>>, usize) { // lento: hasta 2^n grupos
    let total = 1 << numeros.len();
    for m in 0..total { // cada número en binario es un grupo
        let grupo: Vec<usize> = (0..numeros.len()).filter(|i| m >> i & 1 == 1).collect();
        if comprueba(numeros, &grupo, objetivo) {
            return (Some(grupo), m + 1);
        }
    }
    (None, total)
}
// @fin

fn main() {
    let xs = [14, 23, 8, 31, 17, 42, 5, 29];
    let (grupo, probados) = busca(&xs, 130);
    let grupo = grupo.unwrap();
    println!("{}", grupo.iter().map(|&i| xs[i].to_string()).collect::<Vec<_>>().join(" "));
    println!("{probados}");
    println!("{}", if comprueba(&xs, &grupo, 130) { "si" } else { "no" });
}
