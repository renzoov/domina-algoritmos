fn main() {
    // @mostrar
    let mut numeros = vec![10, 9, 1, 25];
    numeros.sort_by(|a, b| b.cmp(a)); // al revés: de mayor a menor

    let mut palabras = vec!["pera", "uva", "sandia", "melon"];
    palabras.sort_by_key(|p| p.len());
    // @fin

    let textos: Vec<String> = numeros.iter().map(|x| x.to_string()).collect();
    println!("{}", textos.join(" "));
    println!("{}", palabras.join(" "));
}
