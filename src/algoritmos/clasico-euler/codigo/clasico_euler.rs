// @mostrar
fn recorrido(lineas: &[Vec<usize>]) -> Vec<usize> {
    let mut quedan = lineas.to_vec(); // lineas[a][b]: cuántas unen a con b
    let suma = |x: &usize| lineas[*x].iter().sum::<usize>();
    let impares: Vec<usize> = (0..lineas.len()).filter(|x| suma(x) % 2 == 1).collect();
    if impares.len() > 2 {
        return vec![]; // imposible
    }
    let mut pila = vec![impares.first().copied().unwrap_or(0)];
    let mut camino = vec![];
    while let Some(&x) = pila.last() {
        if let Some(v) = quedan[x].iter().position(|&c| c > 0) {
            quedan[x][v] -= 1; // se borra la línea en los dos sentidos
            quedan[v][x] -= 1;
            pila.push(v);
        } else {
            camino.push(x); // sin salida: se apunta y se retrocede
            pila.pop();
        }
    }
    camino
}
// @fin

fn main() {
    let g = vec![vec![0, 1, 1, 1, 0], vec![1, 0, 1, 1, 0], vec![1, 1, 0, 1, 1], vec![1, 1, 1, 0, 1], vec![0, 0, 1, 1, 0]];
    println!("{}", recorrido(&g).iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
