// @mostrar
const VENTANA: usize = 32;
const MINIMO: usize = 3;

enum Pieza {
    Letra(u8),
    Copia(usize, usize), // vuelve atrás tantas y copia tantas
}

fn comprime(t: &[u8]) -> Vec<Pieza> {
    let (mut piezas, mut i) = (vec![], 0);
    while i < t.len() {
        let (mut mejor, mut atras) = (0, 0);
        for j in i.saturating_sub(VENTANA)..i { // cada comienzo ya leído
            let k = t[i..].iter().zip(&t[j..]).take_while(|(a, b)| a == b).count();
            if k > mejor {
                (mejor, atras) = (k, i - j);
            }
        }
        if mejor >= MINIMO {
            piezas.push(Pieza::Copia(atras, mejor));
            i += mejor;
        } else {
            piezas.push(Pieza::Letra(t[i])); // la letra tal cual
            i += 1;
        }
    }
    piezas
}

fn descomprime(piezas: &[Pieza]) -> String {
    let mut sale = vec![];
    for p in piezas {
        match *p {
            Pieza::Letra(c) => sale.push(c),
            Pieza::Copia(atras, largo) => {
                for _ in 0..largo {
                    sale.push(sale[sale.len() - atras]); // de una en una: puede pisarse
                }
            }
        }
    }
    String::from_utf8(sale).unwrap()
}
// @fin

fn main() {
    let c = comprime(b"tres tristes tigres");
    for p in &c {
        match p {
            Pieza::Letra(x) => print!("{}", *x as char),
            Pieza::Copia(a, l) => print!("({a},{l})"),
        }
    }
    println!();
    println!("{}", descomprime(&c));
}
