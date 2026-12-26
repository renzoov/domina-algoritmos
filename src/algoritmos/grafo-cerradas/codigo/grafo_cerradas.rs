// @mostrar
fn hunde(m: &mut [Vec<u8>], f: usize, c: usize) {
    if f >= m.len() || c >= m[0].len() || m[f][c] != b'1' {
        return;
    }
    m[f][c] = b'0';
    hunde(m, f + 1, c);
    hunde(m, f, c + 1);
    hunde(m, f.wrapping_sub(1), c); // 0 - 1 da un número enorme: queda fuera
    hunde(m, f, c.wrapping_sub(1));
}

fn islas(mapa: &[&str], solo_interiores: bool) -> usize {
    let mut m: Vec<Vec<u8>> = mapa.iter().map(|f| f.bytes().collect()).collect(); // una copia: se va a borrar
    let (alto, ancho, mut cuantas) = (m.len(), m[0].len(), 0);
    for vuelta in [solo_interiores, false] {
        for f in 0..alto {
            for c in 0..ancho {
                let borde = f == 0 || c == 0 || f == alto - 1 || c == ancho - 1;
                if vuelta && borde {
                    hunde(&mut m, f, c); // primero, fuera las que tocan el borde
                } else if !vuelta && m[f][c] == b'1' {
                    cuantas += 1; // una que no se había visto
                    hunde(&mut m, f, c);
                }
            }
        }
        if !vuelta {
            break;
        }
    }
    cuantas
}
// @fin

fn main() {
    let mapa = ["0000011", "0110001", "0100100", "0000100", "1000000"];
    println!("{} {}", islas(&mapa, false), islas(&mapa, true));
}
