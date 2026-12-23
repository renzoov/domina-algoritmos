// @mostrar
fn equipos(n: u32, k: u32) -> Vec<String> {
    let mut hallados = vec![];
    probar(n, k, 1, &mut String::new(), &mut hallados);
    hallados
}

fn probar(n: u32, faltan: u32, desde: u32, equipo: &mut String, hallados: &mut Vec<String>) {
    if faltan == 0 {
        hallados.push(equipo.clone());
        return;
    }
    for x in desde..=n + 1 - faltan {
        let antes = equipo.len(); // el rango deja sitio para los que faltan
        equipo.push_str(&x.to_string());
        probar(n, faltan - 1, x + 1, equipo, hallados); // solo mayores que x
        equipo.truncate(antes);
    }
}
// @fin

fn main() {
    println!("{}", equipos(4, 2).join(" "));
}
