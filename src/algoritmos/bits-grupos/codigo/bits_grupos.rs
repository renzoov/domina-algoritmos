// @mostrar
fn grupos(cosas: &[&str]) -> Vec<String> {
    let mut todos = vec!["nada".to_string()]; // el grupo 0
    for g in 1..1 << cosas.len() {
        let puestas = (0..cosas.len()).filter(|&k| g >> k & 1 == 1); // los bits encendidos
        let dentro: Vec<&str> = puestas.map(|k| cosas[k]).collect();
        todos.push(dentro.join("+"));
    }
    todos
}
// @fin

fn main() {
    let xs = ["pan", "uva", "sal"];
    println!("{}", grupos(&xs).join(" "));
}
