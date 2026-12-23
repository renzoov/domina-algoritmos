// @mostrar
fn busca(jefe: &mut [usize], mut x: usize) -> usize {
    while jefe[x] != x {
        jefe[x] = jefe[jefe[x]]; // acorta el camino
        x = jefe[x];
    }
    x
}

fn kruskal(n: usize, aristas: &[(usize, usize, u32)]) -> Vec<u32> {
    let mut jefe: Vec<usize> = (0..n).collect(); // unión-búsqueda: cada nodo, su propio jefe
    let mut orden = aristas.to_vec();
    orden.sort_by_key(|a| a.2); // de barata a cara
    let mut elegidas = vec![];
    for (a, b, precio) in orden {
        let (ra, rb) = (busca(&mut jefe, a), busca(&mut jefe, b));
        if ra != rb {
            jefe[ra] = rb; // une dos grupos distintos
            elegidas.push(precio);
        }
    }
    elegidas
}
// @fin

fn main() {
    let a = vec![(0, 1, 6), (0, 2, 5), (1, 2, 2), (1, 3, 7), (2, 3, 8), (2, 4, 9), (3, 4, 3), (3, 5, 4), (4, 5, 1)];
    println!("{}", kruskal(6, &a).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
