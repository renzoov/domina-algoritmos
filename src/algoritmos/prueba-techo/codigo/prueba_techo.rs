// @mostrar
type Cajas<'a> = &'a [Vec<usize>]; // [valor, kilos], de más a menos valor por kilo

fn mochila(cajas: Cajas, caben: usize) -> usize {
    let mut mejor = 0;
    probar(cajas, 0, caben, &mut mejor);
    mejor
}

fn probar(cajas: Cajas, valor: usize, quedan: usize, mejor: &mut usize) {
    *mejor = valor.max(*mejor);
    if techo(cajas, valor, quedan) <= *mejor as f64 {
        return; // ni con suerte mejora: se corta
    }
    let (v, kilos) = (cajas[0][0], cajas[0][1]);
    if kilos <= quedan {
        probar(&cajas[1..], valor + v, quedan - kilos, mejor); // con la caja
    }
    probar(&cajas[1..], valor, quedan, mejor); // sin la caja
}

fn techo(cajas: Cajas, mut valor: usize, mut quedan: usize) -> f64 {
    for c in cajas {
        if c[1] > quedan {
            return valor as f64 + (c[0] * quedan) as f64 / c[1] as f64; // como si se pudiera partir
        }
        valor += c[0];
        quedan -= c[1];
    }
    valor as f64
}
// @fin

fn main() {
    let cs = vec![vec![40, 2], vec![60, 4], vec![50, 5], vec![18, 6]];
    println!("{}", mochila(&cs, 10));
}
