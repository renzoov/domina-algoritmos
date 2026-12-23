// @mostrar
fn prim(red: &[Vec<(usize, u32)>]) -> Vec<u32> {
    let mut cable = vec![u32::MAX; red.len()]; // el más barato que lo une con la zona
    let mut dentro = vec![false; red.len()];
    cable[0] = 0;
    let mut elegidas = vec![];
    while let Some(nodo) = (0..red.len()).filter(|&x| !dentro[x]).min_by_key(|&x| cable[x]) {
        dentro[nodo] = true; // entra en la zona
        if nodo != 0 {
            elegidas.push(cable[nodo]);
        }
        for &(v, precio) in &red[nodo] {
            if !dentro[v] {
                cable[v] = cable[v].min(precio); // solo el precio, sin sumar
            }
        }
    }
    elegidas
}
// @fin

fn main() {
    let g = vec![vec![(1, 6), (2, 5)], vec![(0, 6), (2, 2), (3, 7)], vec![(0, 5), (1, 2), (3, 8), (4, 9)], vec![(1, 7), (2, 8), (4, 3), (5, 4)], vec![(2, 9), (3, 3), (5, 1)], vec![(3, 4), (4, 1)]];
    println!("{}", prim(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
