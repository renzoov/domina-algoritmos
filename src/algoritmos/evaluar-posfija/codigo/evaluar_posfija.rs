// @mostrar
fn evaluar(expresion: &str) -> Option<i32> {
    let mut pila = Vec::new();
    for pieza in expresion.split_whitespace() {
        if let Ok(numero) = pieza.parse::<i32>() {
            pila.push(numero);
            continue;
        }
        let b = pila.pop()?; // el de arriba es el segundo
        let a = pila.pop()?;
        pila.push(match pieza {
            "+" => a + b,
            "-" => a - b,
            "*" => a * b,
            "/" => a / b,
            _ => return None,
        });
    }
    pila.pop()
}
// @fin

fn main() {
    println!("{}", evaluar("3 4 2 * +").unwrap());
    println!("{}", evaluar("8 2 - 3 /").unwrap());
}
