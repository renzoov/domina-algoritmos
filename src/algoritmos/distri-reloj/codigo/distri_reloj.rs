// @mostrar
use std::collections::HashMap;

enum Que {
    Algo,
    Envia(u32),
    Recibe(u32),
}

fn horas(sucesos: &[(char, Que)]) -> Vec<u32> {
    let mut reloj = HashMap::new();
    let mut en_viaje = HashMap::new();
    let mut sale = vec![];
    for (maquina, que) in sucesos {
        let hora = reloj.entry(*maquina).or_insert(0);
        if let Que::Recibe(m) = que {
            *hora = (*hora).max(en_viaje[m]); // nunca antes de que lo enviaran
        }
        *hora += 1;
        if let Que::Envia(m) = que {
            en_viaje.insert(*m, *hora); // la hora viaja con el mensaje
        }
        sale.push(*hora);
    }
    sale
}
// @fin

fn main() {
    let r = horas(&[('A', Que::Algo), ('A', Que::Envia(1)), ('B', Que::Algo), ('B', Que::Recibe(1)),
        ('C', Que::Algo), ('B', Que::Envia(2)), ('C', Que::Recibe(2))]);
    println!("{}", r.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" "));
}
