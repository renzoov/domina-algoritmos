// @mostrar
const CODIGO: [(char, &str); 3] = [('a', "0"), ('n', "10"), ('b', "11")];

#[derive(Default)]
struct Nodo {
    letra: Option<char>, // solo en las hojas
    ramas: [Option<Box<Nodo>>; 2],
}

fn escribe(texto: &str) -> String {
    let de = |c| CODIGO.iter().find(|x| x.0 == c).unwrap().1;
    texto.chars().map(de).collect() // sin separadores
}

fn lee(bits: &str) -> String {
    let mut raiz = Nodo::default(); // el árbol sale de los códigos
    for (letra, codigo) in CODIGO {
        let mut n = &mut raiz;
        for b in codigo.bytes() {
            n = n.ramas[(b - b'0') as usize].get_or_insert_default();
        }
        n.letra = Some(letra);
    }
    let (mut sale, mut n) = (String::new(), &raiz);
    for b in bits.bytes() {
        n = n.ramas[(b - b'0') as usize].as_ref().unwrap(); // se baja una rama por bit
        if let Some(c) = n.letra {
            sale.push(c); // hoja: una letra, y vuelta a la raíz
            n = &raiz;
        }
    }
    sale
}
// @fin

fn main() {
    let bits = escribe("banana");
    println!("{bits}");
    println!("{}", lee(&bits));
}
