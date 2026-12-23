// @mostrar
const M: u64 = 1_000_000_007;

fn por(a: [[u64; 2]; 2], b: [[u64; 2]; 2]) -> [[u64; 2]; 2] {
    a.map(|[x, y]| [0, 1].map(|c| (x * b[0][c] + y * b[1][c]) % M)) // dos matrices de 2 × 2
}

fn fibonacci(mut n: u64) -> u64 {
    let mut r = [[1, 0], [0, 1]]; // la que no cambia nada, como el 1
    let mut b = [[1, 1], [1, 0]]; // un paso de Fibonacci
    while n > 0 {
        if n & 1 == 1 {
            r = por(r, b);
        }
        b = por(b, b);
        n >>= 1;
    }
    r[0][1]
}
// @fin

fn main() {
    println!("{}", fibonacci(10));
    println!("{}", fibonacci(1000000000));
}
