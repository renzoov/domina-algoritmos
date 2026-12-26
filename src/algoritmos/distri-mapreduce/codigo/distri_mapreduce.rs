// @mostrar
use std::collections::HashMap;

fn mapea(texto: &str) -> Vec<(String, u32)> { // una máquina, un texto
    texto.split(' ').map(|palabra| (palabra.to_string(), 1)).collect()
}

fn reparte(parejas: Vec<(String, u32)>, maquinas: usize) -> Vec<HashMap<String, Vec<u32>>> {
    let mut cajas = vec![HashMap::new(); maquinas];
    for (clave, valor) in parejas {
        let caja = clave.bytes().map(|b| b as usize).sum::<usize>() % maquinas; // la misma palabra, a la misma máquina
        cajas[caja].entry(clave).or_insert_with(Vec::new).push(valor);
    }
    cajas
}

fn reduce(clave: String, valores: Vec<u32>) -> (String, u32) { // una máquina, una palabra
    (clave, valores.iter().sum())
}

fn cuenta(textos: &[&str], maquinas: usize) -> Vec<(String, u32)> {
    let parejas = textos.iter().flat_map(|t| mapea(t)).collect();
    reparte(parejas, maquinas).into_iter().flatten().map(|(c, vs)| reduce(c, vs)).collect()
}
// @fin

fn main() {
    let mut r = cuenta(&["sol mar sol", "mar luz", "rio sol mar"], 2);
    r.sort();
    for (palabra, veces) in r {
        println!("{palabra} {veces}");
    }
}
