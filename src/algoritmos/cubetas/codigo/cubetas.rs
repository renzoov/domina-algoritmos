// @mostrar
fn ordenar(lista: &[i32]) -> Vec<i32> {
    let (n, tope) = (lista.len(), 100);
    let mut cubetas = vec![vec![]; n];
    for &x in lista {
        cubetas[x as usize * n / tope].push(x); // de 0 a n - 1
    }
    for c in &mut cubetas {
        c.sort(); // son muy pocos
    }
    cubetas.concat()
}
// @fin

fn main() {
    let lista: Vec<i32> = vec![42, 7, 58, 31, 49, 12, 85, 37];
    let lista = ordenar(&lista);
    let textos: Vec<String> = lista.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
}
