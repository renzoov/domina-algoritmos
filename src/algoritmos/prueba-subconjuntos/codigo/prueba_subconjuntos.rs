// @mostrar
fn bolsas(cosas: &[&str]) -> Vec<String> {
    let mut halladas = vec![];
    decidir(cosas, &mut vec![], &mut halladas);
    halladas
}

fn decidir<'a>(faltan: &[&'a str], bolsa: &mut Vec<&'a str>, halladas: &mut Vec<String>) {
    let Some((cosa, resto)) = faltan.split_first() else {
        halladas.push(if bolsa.is_empty() { "nada".into() } else { bolsa.join("+") });
        return; // todo decidido
    };
    bolsa.push(cosa); // sí lo llevo
    decidir(resto, bolsa, halladas);
    bolsa.pop(); // deshacer
    decidir(resto, bolsa, halladas); // no lo llevo
}
// @fin

fn main() {
    let xs = ["pan", "uva", "sal"];
    println!("{}", bolsas(&xs).join(" "));
}
