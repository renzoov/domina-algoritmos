// @mostrar
type Arbol = Option<Box<Nodo>>;

struct Nodo {
    valor: i32,
    izq: Arbol,
    der: Arbol,
}

fn construye(raices: &mut impl Iterator<Item = i32>, ino: &[i32]) -> Arbol {
    if ino.is_empty() {
        return None;
    }
    let valor = raices.next()?; // la siguiente del preorden es la raíz
    let corte = ino.iter().position(|&x| x == valor)?; // con muchos nodos, mejor un mapa
    let izq = construye(raices, &ino[..corte]);
    Some(Box::new(Nodo { valor, izq, der: construye(raices, &ino[corte + 1..]) }))
}

fn postorden(n: &Arbol, sale: &mut Vec<String>) {
    if let Some(n) = n {
        postorden(&n.izq, sale);
        postorden(&n.der, sale);
        sale.push(n.valor.to_string());
    }
}
// @fin

fn main() {
    let mut sale = vec![];
    postorden(&construye(&mut [3, 9, 1, 2, 7].into_iter(), &[1, 9, 2, 3, 7]), &mut sale);
    println!("{}", sale.join(" "));
}
