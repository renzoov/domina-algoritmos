// @mostrar
use std::collections::VecDeque;

fn girar(valores: &[i32], k: i32) -> VecDeque<i32> {
    let mut cola: VecDeque<i32> = valores.iter().copied().collect();
    for _ in 0..k.abs() {
        if k > 0 {
            if let Some(x) = cola.pop_back() {
                cola.push_front(x); // del final al principio
            }
        } else if let Some(x) = cola.pop_front() {
            cola.push_back(x); // del principio al final
        }
    }
    cola
}
// @fin

fn main() {
    for k in [2, -1] {
        let textos: Vec<String> = girar(&[1, 2, 3, 4, 5], k).iter().map(|x| x.to_string()).collect();
        println!("{}", textos.join(" "));
    }
}
