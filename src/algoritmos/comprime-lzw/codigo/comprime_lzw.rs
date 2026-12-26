// @mostrar
use std::collections::HashMap;

fn comprime(t: &str, letras: &str) -> Vec<usize> {
    let mut dic: HashMap<String, usize> = letras.chars().enumerate().map(|(i, c)| (c.to_string(), i)).collect();
    let (mut sale, mut w) = (vec![], String::new());
    for c in t.chars() {
        let mas = format!("{w}{c}");
        if dic.contains_key(&mas) {
            w = mas; // se alarga mientras se conozca
        } else {
            sale.push(dic[&w]);
            dic.insert(mas, dic.len()); // entrada nueva: lo conocido y una letra más
            w = c.to_string();
        }
    }
    sale.push(dic[&w]);
    sale
}

fn descomprime(codigos: &[usize], letras: &str) -> String {
    let mut dic: Vec<String> = letras.chars().map(String::from).collect();
    let mut w = dic[codigos[0]].clone();
    let mut sale = w.clone();
    for &k in &codigos[1..] {
        let e = dic.get(k).cloned().unwrap_or_else(|| format!("{w}{}", &w[..1])); // el que aún se está creando
        sale += &e;
        dic.push(format!("{w}{}", &e[..1])); // la misma entrada que creó el otro
        w = e;
    }
    sale
}
// @fin

fn main() {
    let c = comprime("ABABABA", "AB");
    println!("{}", c.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
    println!("{}", descomprime(&c, "AB"));
}
