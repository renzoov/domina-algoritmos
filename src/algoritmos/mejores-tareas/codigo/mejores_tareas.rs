// @mostrar
use std::collections::HashMap;

fn turnos(tareas: &str, descanso: usize) -> usize {
    let mut veces: HashMap<char, usize> = HashMap::new();
    for t in tareas.chars() {
        *veces.entry(t).or_default() += 1;
    }
    let mas = *veces.values().max().unwrap();
    let empatadas = veces.values().filter(|&&v| v == mas).count(); // tantas veces como la que más
    let marco = (mas - 1) * (descanso + 1) + empatadas; // bloques enteros, y el último
    marco.max(tareas.len()) // si sobran tareas, no hay pausas
}
// @fin

fn main() {
    println!("{} {}", turnos("AAABBC", 2), turnos("AAABBBCDE", 2));
}
