// @mostrar
fn con_tabla(n: usize) -> u64 {
    let mut tabla = vec![0, 1];
    for i in 2..=n {
        tabla.push(tabla[i - 1] + tabla[i - 2]);
    }
    tabla[n]
}

fn con_dos(n: usize) -> u64 {
    let (mut a, mut b) = (0, 1); // fib(0) y fib(1)
    for _ in 0..n {
        (a, b) = (b, a + b); // avanzan una casilla
    }
    a
}
// @fin

fn main() {
    println!("{}", con_tabla(50));
    println!("{}", con_dos(50));
}
