// @mostrar
use std::collections::HashMap;

type Indice<'a> = HashMap<&'a str, HashMap<usize, u32>>;

fn construye<'a>(paginas: &[&'a str]) -> Indice<'a> { // de cada palabra, en qué páginas y cuántas veces
    let mut indice = Indice::new();
    for (p, texto) in paginas.iter().enumerate() {
        for palabra in texto.split(' ') {
            *indice.entry(palabra).or_default().entry(p).or_default() += 1;
        }
    }
    indice
}

fn busca(indice: &Indice, cuantas: usize, consulta: &str) -> Vec<usize> {
    let mut puntos: HashMap<usize, f64> = HashMap::new();
    for donde in consulta.split(' ').filter_map(|palabra| indice.get(palabra)) {
        let vale = (cuantas as f64 / donde.len() as f64).ln(); // las palabras raras valen más
        for (&p, &veces) in donde {
            *puntos.entry(p).or_default() += veces as f64 * vale;
        }
    }
    let mut sale: Vec<usize> = puntos.keys().copied().collect();
    sale.sort_by(|a, b| puntos[b].total_cmp(&puntos[a]).then(a.cmp(b)));
    sale
}
// @fin

fn main() {
    let paginas = ["el gato duerme y el gato come", "el gato y el perro", "un gato negro", "el perro come"];
    let r = busca(&construye(&paginas), paginas.len(), "gato negro");
    println!("{}", r.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
