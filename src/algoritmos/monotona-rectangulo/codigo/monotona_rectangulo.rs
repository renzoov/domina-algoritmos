// @mostrar
fn rectangulo(barras: &[usize]) -> usize {
    let (mut pila, mut mejor): (Vec<usize>, usize) = (vec![], 0); // posiciones, de más baja a más alta
    for i in 0..=barras.len() {
        let h = *barras.get(i).unwrap_or(&0); // el 0 final las saca a todas
        while let Some(p) = pila.pop_if(|p| barras[*p] >= h) { // esta ya no puede seguir a la derecha
            let izq = pila.last().map_or(0, |a| a + 1); // justo detrás de la más baja anterior
            mejor = mejor.max(barras[p] * (i - izq));
        }
        pila.push(i);
    }
    mejor
}
// @fin

fn main() {
    println!("{}", rectangulo(&[2, 4, 5, 3, 1, 4]));
}
