use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    // @mostrar
    let mut menores: BinaryHeap<_> = [5, 2, 8, 1].into_iter().map(Reverse).collect();
    println!("{}", menores.pop().unwrap().0);
    println!("{}", menores.pop().unwrap().0);

    let mut mayores = BinaryHeap::from([5, 2, 8, 1]);
    println!("{}", mayores.pop().unwrap());
    // @fin
}
