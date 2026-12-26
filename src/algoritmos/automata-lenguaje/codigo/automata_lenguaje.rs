// @mostrar
// La biblioteca estándar no trae expresiones regulares: se usa la caja «regex».
// Para algo tan pequeño basta con mirar los bytes.
fn es_fecha(b: &[u8]) -> bool { // cuatro cifras, guion, dos, guion, dos
    b.iter().enumerate().all(|(i, c)| if i == 4 || i == 7 { *c == b'-' } else { c.is_ascii_digit() })
}

fn donde(texto: &str) -> Vec<usize> {
    let ventanas = texto.as_bytes().windows(10).enumerate();
    ventanas.filter(|(_, v)| es_fecha(v)).map(|(i, _)| i).collect()
}

fn dar_la_vuelta(texto: &str) -> String {
    let mut sale = texto.to_string();
    for i in donde(texto) {
        let f = &texto[i..i + 10];
        sale.replace_range(i..i + 10, &format!("{}/{}/{}", &f[8..], &f[5..7], &f[..4])); // mide lo mismo
    }
    sale
}
// @fin

fn main() {
    let t = "del 2026-12-25 al 2027-01-06";
    let f: Vec<&str> = donde(t).iter().map(|&i| &t[i..i + 10]).collect();
    println!("{}", f.join(" "));
    println!("{}", dar_la_vuelta(t));
}
