// @mostrar
fn comprime(t: &str) -> String {
    let (t, mut sale, mut i) = (t.as_bytes(), String::new(), 0);
    while i < t.len() {
        let racha = t[i..].iter().take_while(|&&x| x == t[i]).count(); // lo que dura
        sale += &format!("{racha}{}", t[i] as char); // cuántas y cuál
        i += racha;
    }
    sale
}

fn descomprime(c: &str) -> String {
    let (mut sale, mut veces) = (String::new(), 0);
    for x in c.chars() {
        if let Some(d) = x.to_digit(10) {
            veces = veces * 10 + d as usize; // puede tener varias cifras
        } else {
            sale += &x.to_string().repeat(veces);
            veces = 0;
        }
    }
    sale
}
// @fin

fn main() {
    let c = comprime(".....##....#");
    println!("{c}");
    println!("{}", descomprime(&c));
}
