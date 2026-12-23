// @mostrar
fn fiesta(hijos: &[Vec<usize>], alegria: &[u32]) -> u32 {
    let (va, no_va) = mira(hijos, alegria, 0);
    va.max(no_va)
}

fn mira(hijos: &[Vec<usize>], alegria: &[u32], i: usize) -> (u32, u32) {
    let (mut va, mut no_va) = (alegria[i], 0); // dos números: si va i, y si no va
    for &h in &hijos[i] {
        let (h_va, h_no_va) = mira(hijos, alegria, h);
        va += h_no_va; // si va el jefe, este se queda en casa
        no_va += h_va.max(h_no_va); // si no, lo que más convenga
    }
    (va, no_va)
}
// @fin

fn main() {
    let hijos = vec![vec![1, 2], vec![3, 4], vec![5], vec![], vec![], vec![]];
    let alegria = [3, 9, 4, 2, 3, 8];
    println!("{}", fiesta(&hijos, &alegria));
}
