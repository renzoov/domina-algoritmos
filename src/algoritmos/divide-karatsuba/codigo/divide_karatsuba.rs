// @mostrar
fn karatsuba(x: u64, y: u64) -> u64 {
    if x < 10 || y < 10 {
        return x * y; // una cifra: tabla de multiplicar
    }
    let corte = 10u64.pow(x.max(y).to_string().len() as u32 / 2);
    let (a, b) = (x / corte, x % corte); // x = a · corte + b
    let (c, d) = (y / corte, y % corte);
    let altas = karatsuba(a, c);
    let bajas = karatsuba(b, d);
    let medio = karatsuba(a + b, c + d) - altas - bajas; // el tercer producto
    altas * corte * corte + medio * corte + bajas
}
// @fin

fn main() {
    println!("{}", karatsuba(1234, 5678));
}
