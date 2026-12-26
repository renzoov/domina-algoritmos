// @mostrar
fn bastan(calles: &[[u32; 2]], k: u32) -> bool {
    if calles.is_empty() {
        return true; // todas vigiladas
    }
    if k == 0 {
        return false;
    }
    calles[0].iter().any(|x| { // una punta u otra
        let quedan: Vec<_> = calles.iter().copied().filter(|c| !c.contains(x)).collect();
        bastan(&quedan, k - 1)
    })
}
// @fin

fn main() {
    let calles = [[0, 1], [0, 2], [0, 3], [3, 4], [3, 5], [5, 6]];
    println!("{}", [2, 3].map(|k| if bastan(&calles, k) { "si" } else { "no" }).join(" "));
}
