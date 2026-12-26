// @mostrar
struct Estado { // su letra y hasta dos salidas
    letra: char,
    a: Option<usize>,
    b: Option<usize>,
}

fn nuevo(es: &mut Vec<Estado>, letra: char) -> usize {
    es.push(Estado { letra, a: None, b: None });
    es.len() - 1
}

fn compila(posfija: &str) -> Vec<Estado> {
    let mut es: Vec<Estado> = vec![];
    let mut pila: Vec<(usize, usize)> = vec![]; // trozos: (inicio, fin)
    for c in posfija.chars() {
        let trozo = match c {
            '.' => { // una detrás de otra
                let (y, x) = (pila.pop().unwrap(), pila.pop().unwrap());
                es[x.1].a = Some(y.0);
                (x.0, y.1)
            }
            '|' => { // una u otra
                let (y, x) = (pila.pop().unwrap(), pila.pop().unwrap());
                let (i, f) = (nuevo(&mut es, '-'), nuevo(&mut es, '-'));
                (es[i].a, es[i].b) = (Some(x.0), Some(y.0));
                (es[x.1].a, es[y.1].a) = (Some(f), Some(f));
                (i, f)
            }
            '*' => { // cero o más veces
                let x = pila.pop().unwrap();
                let (i, f) = (nuevo(&mut es, '-'), nuevo(&mut es, '-'));
                (es[i].a, es[i].b) = (Some(x.0), Some(f));
                es[x.1].a = Some(i); // la vuelta
                (i, f)
            }
            _ => { // una letra
                let (i, f) = (nuevo(&mut es, c), nuevo(&mut es, '-'));
                es[i].a = Some(f);
                (i, f)
            }
        };
        pila.push(trozo);
    }
    es
}
// @fin

fn main() {
    let ver = |x: Option<usize>| x.map_or("-".to_string(), |v| v.to_string());
    for (i, e) in compila("ab|*c.").iter().enumerate() {
        println!("{i} {} {} {}", e.letra, ver(e.a), ver(e.b));
    }
}
