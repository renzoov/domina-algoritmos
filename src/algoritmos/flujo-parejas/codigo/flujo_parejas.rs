// @mostrar
fn coloca(sabe: &[Vec<usize>], dueno: &mut [i32], persona: usize, vistas: &mut [bool]) -> bool {
    for &t in &sabe[persona] {
        if vistas[t] {
            continue;
        }
        vistas[t] = true;
        // libre, o quien la tiene puede cambiarse a otra
        if dueno[t] == -1 || coloca(sabe, dueno, dueno[t] as usize, vistas) {
            dueno[t] = persona as i32;
            return true;
        }
    }
    false
}

fn empareja(sabe: &[Vec<usize>], tareas: usize) -> Vec<i32> {
    let mut dueno = vec![-1; tareas]; // quién hace cada tarea
    for persona in 0..sabe.len() {
        coloca(sabe, &mut dueno, persona, &mut vec![false; tareas]);
    }
    dueno
}
// @fin

fn main() {
    let g = vec![vec![0, 1], vec![0], vec![1, 2, 3], vec![2]];
    println!("{}", empareja(&g, 4).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
