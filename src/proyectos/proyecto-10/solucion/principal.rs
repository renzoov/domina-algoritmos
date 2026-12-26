// Planificador de tareas: solución.
use std::cmp::Reverse;
use std::collections::{BTreeMap, BTreeSet, BinaryHeap, HashMap};
use std::io::BufRead;

// @parte tareas
#[derive(Default, Debug)]
struct Plan {
    horas: BTreeMap<String, i64>,
    antes: BTreeMap<String, BTreeSet<String>>, // tarea -> las que van antes, sin repetir
}

impl Plan {
    fn tarea(&mut self, nombre: &str, horas: i64, antes: impl IntoIterator<Item = String>) {
        self.horas.insert(nombre.to_string(), horas);
        self.antes.insert(nombre.to_string(), antes.into_iter().collect());
    }

    fn falta(&self) -> BTreeSet<&str> {
        self.antes.values().flatten().filter(|a| !self.horas.contains_key(*a)).map(String::as_str).collect()
    }

    // Lo mismo al revés: a quién desbloquea cada una
    fn despues(&self) -> HashMap<&str, Vec<&str>> {
        let mut sale: HashMap<&str, Vec<&str>> = self.horas.keys().map(|t| (t.as_str(), vec![])).collect();
        for (t, xs) in &self.antes {
            for a in xs {
                sale.entry(a).or_default().push(t);
            }
        }
        sale
    }

    // Cuántas le faltan a cada una para poder empezar
    fn faltan(&self) -> BTreeMap<&str, usize> {
        self.antes.iter().map(|(t, xs)| (t.as_str(), xs.len())).collect()
    }
}
// @fin

// @parte orden
// Kahn, con un montículo para que los empates salgan por orden alfabético
fn orden(plan: &Plan) -> Vec<&str> {
    let (mut faltan, despues, mut sale) = (plan.faltan(), plan.despues(), vec![]);
    let mut listas: BinaryHeap<_> = faltan.iter().filter(|x| *x.1 == 0).map(|x| Reverse(*x.0)).collect(); // con Reverse sale la primera
    while let Some(Reverse(t)) = listas.pop() {
        sale.push(t);
        for &s in &despues[t] {
            let quedan = faltan.get_mut(s).unwrap();
            *quedan -= 1;
            if *quedan == 0 {
                listas.push(Reverse(s));
            }
        }
    }
    sale // si faltan tareas, hay un círculo
}

fn tandas(plan: &Plan) -> Vec<BTreeSet<&str>> {
    let (mut numero, mut sale) = (HashMap::new(), vec![]);
    for t in orden(plan) {
        let n = plan.antes[t].iter().map(|a| numero[a.as_str()] + 1).max().unwrap_or(0);
        numero.insert(t, n);
        if n == sale.len() {
            sale.push(BTreeSet::new());
        }
        sale[n].insert(t);
    }
    sale
}
// @fin

// @parte circulo
// Un círculo, empezando por su primera tarea en orden alfabético, o nada
fn circulo(plan: &Plan) -> Vec<&str> {
    let hechas = orden(plan);
    let atascadas: BTreeSet<&str> = plan.horas.keys().map(String::as_str).filter(|t| !hechas.contains(t)).collect();
    let Some(&primera) = atascadas.first() else { return vec![] };
    let (mut camino, mut t) = (vec![], primera);
    let desde = loop { // una atascada siempre espera a otra atascada
        if let Some(i) = camino.iter().position(|x| *x == t) {
            break i;
        }
        camino.push(t);
        t = plan.antes[t].iter().map(String::as_str).find(|a| atascadas.contains(a)).unwrap(); // están en orden: es la primera
    };
    let mut giro = camino.split_off(desde);
    let k = (0..giro.len()).min_by_key(|&i| giro[i]).unwrap();
    giro.rotate_left(k);
    giro
}
// @fin

// @parte critica
type Horas<'a> = HashMap<&'a str, i64>;

// Lo antes que puede empezar cada una, lo más tarde que debe, y el total
fn tiempos(plan: &Plan) -> (Horas<'_>, Horas<'_>, i64) {
    let (pasos, despues) = (orden(plan), plan.despues());
    let (mut pronto, mut tarde, mut total): (Horas, Horas, i64) = (HashMap::new(), HashMap::new(), 0);
    for &t in &pasos {
        let empieza = plan.antes[t].iter().map(|a| pronto[a.as_str()] + plan.horas[a]).max().unwrap_or(0);
        pronto.insert(t, empieza);
        total = total.max(empieza + plan.horas[t]);
    }
    for &t in pasos.iter().rev() {
        let limite = despues[t].iter().map(|s| tarde[s]).min().unwrap_or(total);
        tarde.insert(t, limite - plan.horas[t]);
    }
    (pronto, tarde, total)
}

// Una cadena de tareas sin holgura, del principio al final
fn critica(plan: &Plan) -> (Vec<&str>, i64) {
    let (pronto, tarde, total) = tiempos(plan);
    let (mut cadena, mut hora): (Vec<&str>, i64) = (vec![], 0);
    for t in orden(plan) {
        let sigue = cadena.last().is_none_or(|ultima| plan.antes[t].contains(*ultima));
        if sigue && pronto[t] == tarde[t] && pronto[t] == hora {
            cadena.push(t);
            hora += plan.horas[t];
        }
    }
    (cadena, total)
}
// @fin

// @parte reparte
struct Turno<'a> {
    hora: i64,
    quien: usize,
    tarea: &'a str,
}

// Cuando alguien queda libre, coge la tarea lista más urgente
fn reparte(plan: &Plan, personas: usize) -> (Vec<Turno<'_>>, i64) {
    let (tarde, despues, mut faltan) = (tiempos(plan).1, plan.despues(), plan.faltan());
    // urgente = la que antes tiene que empezar; si empatan, por orden alfabético
    let mut listas: BinaryHeap<_> = faltan.iter().filter(|x| *x.1 == 0).map(|x| Reverse((tarde[x.0], *x.0))).collect();
    let mut libres: BinaryHeap<_> = (1..=personas).map(Reverse).collect();
    let mut haciendo = BinaryHeap::new(); // (hora en que acaba, quién, tarea)
    let (mut turnos, mut hora) = (vec![], 0);
    loop {
        while !listas.is_empty() && !libres.is_empty() {
            let (Reverse((_, tarea)), Reverse(quien)) = (listas.pop().unwrap(), libres.pop().unwrap());
            turnos.push(Turno { hora, quien, tarea });
            haciendo.push(Reverse((hora + plan.horas[tarea], quien, tarea)));
        }
        let Some(&Reverse((proxima, _, _))) = haciendo.peek() else { return (turnos, hora) };
        hora = proxima; // salta a la próxima que acaba
        while let Some(&Reverse((acaba, quien, tarea))) = haciendo.peek() && acaba == hora {
            haciendo.pop();
            libres.push(Reverse(quien));
            for &s in &despues[tarea] {
                let quedan = faltan.get_mut(s).unwrap();
                *quedan -= 1;
                if *quedan == 0 {
                    listas.push(Reverse((tarde[s], s)));
                }
            }
        }
    }
}
// @fin

// @parte huecos
type Rato = (i64, i64);

// Une los que se pisan o se tocan
fn junta(ratos: &[Rato]) -> Vec<Rato> {
    let (mut orden, mut sale): (Vec<Rato>, Vec<Rato>) = (ratos.to_vec(), vec![]);
    orden.sort();
    for (a, b) in orden {
        match sale.last_mut() {
            Some(ultimo) if a <= ultimo.1 => ultimo.1 = ultimo.1.max(b),
            _ => sale.push((a, b)),
        }
    }
    sale
}

fn huecos(ocupado: &[Rato], mut desde: i64, hasta: i64) -> Vec<Rato> {
    let mut sale = vec![];
    for (a, b) in junta(ocupado) {
        if a > desde && desde < hasta {
            sale.push((desde, a.min(hasta)));
        }
        desde = desde.max(b);
    }
    if desde < hasta {
        sale.push((desde, hasta));
    }
    sale
}
// @fin

// @parte calendario
// De horas de trabajo a horas del calendario: se saltan los ratos ocupados
fn al_reloj(ocupado: &[Rato], mut hora: i64, acaba: bool) -> i64 {
    for (a, b) in junta(ocupado) {
        if hora < a || (acaba && hora == a) {
            break; // lo que acaba justo al empezar un rato ocupado, acaba ahí
        }
        hora += b - a;
    }
    hora
}
// @fin

struct Azar(i64);

impl Azar {
    fn hasta(&mut self, tope: i64) -> i64 {
        self.0 = self.0 * 48271 % 2147483647;
        self.0 % tope
    }
}

// @parte azar
fn prueba_azar(mut azar: Azar, n: usize) -> String {
    for _ in 0..n {
        let (mut plan, cuantas) = (Plan::default(), 1 + azar.hasta(6));
        for i in 0..cuantas { // casi siempre se mira atrás; a veces, a cualquiera
            let tope = if azar.hasta(8) == 0 { cuantas } else { i };
            let (horas, k) = (1 + azar.hasta(9), azar.hasta(3));
            let antes: Vec<String> = (0..if tope > 0 { k } else { 0 }).map(|_| format!("t{}", azar.hasta(tope))).collect();
            plan.tarea(&format!("t{i}"), horas, antes);
        }
        if let Some(mal) = revisa(&plan, &mut azar) {
            return format!("falla {mal}: {plan:?}");
        }
    }
    "bien".to_string()
}

// ¿Va cada tarea detrás de las que necesita?
fn vale(plan: &Plan, pasos: &[&str]) -> bool {
    pasos.iter().enumerate().all(|(i, t)| plan.antes[*t].iter().all(|a| pasos[..i].contains(&a.as_str())))
}

// ¿Hay algún orden que valga? Los prueba todos: en el sitio k, cada una de las que quedan
fn se_puede(plan: &Plan, pasos: &mut Vec<&str>, k: usize) -> bool {
    if k == pasos.len() {
        return vale(plan, pasos);
    }
    (k..pasos.len()).any(|i| {
        pasos.swap(k, i);
        let bien = se_puede(plan, pasos, k + 1);
        pasos.swap(k, i);
        bien
    })
}

fn revisa(plan: &Plan, azar: &mut Azar) -> Option<&'static str> {
    let (pasos, giro) = (orden(plan), circulo(plan));
    let posible = se_puede(plan, &mut plan.horas.keys().map(String::as_str).collect(), 0);
    if posible != (pasos.len() == plan.horas.len()) || !vale(plan, &pasos) {
        return Some("orden");
    }
    if posible != giro.is_empty() || (0..giro.len()).any(|i| !plan.antes[giro[i]].contains(giro[(i + 1) % giro.len()])) {
        return Some("circulo");
    }
    if !posible {
        return None;
    }
    let (trabajo, (cadena, total)) = (plan.horas.values().sum::<i64>(), critica(plan));
    if cadena.iter().map(|t| plan.horas[*t]).sum::<i64>() != total || reparte(plan, plan.horas.len()).1 != total {
        return Some("critica");
    }
    let (turnos, fin) = reparte(plan, 2);
    let empieza: Horas = turnos.iter().map(|t| (t.tarea, t.hora)).collect();
    let acaba = |t: &str| empieza[t] + plan.horas[t];
    let mal = |t: &Turno| {
        let juntas = pasos.iter().filter(|p| empieza[*p] <= t.hora && t.hora < acaba(p)).count();
        juntas > 2 || plan.antes[t.tarea].iter().any(|a| acaba(a) > t.hora)
    };
    if turnos.iter().any(mal) || reparte(plan, 1).1 != trabajo || fin < total || 2 * fin < trabajo || fin > trabajo {
        return Some("reparte");
    }
    let ratos = azar.hasta(5);
    let mut rato = || {
        let a = azar.hasta(20);
        (a, a + 1 + azar.hasta(5))
    };
    let ocupado: Vec<Rato> = (0..ratos).map(|_| rato()).collect();
    let libres: Vec<i64> = (0..24).filter(|&h| !ocupado.iter().any(|&(a, b)| a <= h && h < b)).collect();
    if !huecos(&ocupado, 0, 24).into_iter().flat_map(|(a, b)| a..b).eq(libres.iter().copied()) {
        return Some("huecos");
    }
    (0..).zip(&libres).any(|(i, &h)| al_reloj(&ocupado, i, false) != h).then_some("calendario")
}
// @fin

#[derive(Default)]
struct Estado {
    plan: Plan,
    ocupado: Vec<Rato>,
}

fn en_turnos(plan: &Plan, personas: usize, reloj: impl Fn(i64, bool) -> i64) -> String {
    let (turnos, fin) = reparte(plan, personas);
    let uno = |t: &Turno| format!("{}-{} persona {}: {}", reloj(t.hora, false), reloj(t.hora + plan.horas[t.tarea], true), t.quien, t.tarea);
    let mut sale: Vec<String> = turnos.iter().map(uno).collect();
    sale.push(format!("acaba en {}", reloj(fin, true)));
    sale.join("\n")
}

fn une<'a>(xs: impl IntoIterator<Item = &'a str>) -> String {
    xs.into_iter().collect::<Vec<_>>().join(" ")
}

impl Estado {
    fn carga(&mut self, archivo: &str) -> String {
        *self = Estado::default();
        for linea in std::fs::read_to_string(archivo).expect("no se puede leer el archivo").lines() {
            let partes: Vec<&str> = linea.split_whitespace().collect();
            if !partes.is_empty() {
                self.haz(partes[0], &partes[1..]);
            }
        }
        format!("{} tareas, {} horas", self.plan.horas.len(), self.plan.horas.values().sum::<i64>())
    }

    fn haz(&mut self, cual: &str, a: &[&str]) -> String {
        match cual {
            "carga" => self.carga(a[0]),
            "tarea" => {
                self.plan.tarea(a[0], num(a[1]), a[2..].iter().map(|x| x.to_string()));
                String::new()
            }
            "ocupado" => {
                self.ocupado.push((num(a[0]), num(a[1])));
                String::new()
            }
            "falta" => {
                let falta = une(self.plan.falta());
                if falta.is_empty() { "nada".to_string() } else { falta }
            }
            "huecos" => {
                let sale: Vec<String> = huecos(&self.ocupado, num(a[0]), num(a[1])).iter().map(|(a, b)| format!("{a}-{b}")).collect();
                if sale.is_empty() { "ninguno".to_string() } else { sale.join("\n") }
            }
            "azar" => prueba_azar(Azar(num(a[0])), num(a[1])),
            _ => self.calcula(cual, a),
        }
    }

    // Antes de calcular nada, comprueba que el plan se pueda hacer
    fn calcula(&self, cual: &str, a: &[&str]) -> String {
        let plan = &self.plan;
        if !plan.falta().is_empty() {
            return format!("falta definir: {}", une(plan.falta()));
        }
        let giro = circulo(plan);
        if !giro.is_empty() {
            return format!("circulo: {} <- {}", giro.join(" <- "), giro[0]);
        }
        match cual {
            "circulo" => "ninguno".to_string(),
            "orden" => orden(plan).join(" "),
            "tandas" => tandas(plan).into_iter().map(une).collect::<Vec<_>>().join("\n"),
            "critica" => {
                let (cadena, total) = critica(plan);
                format!("{total} horas: {}", cadena.join(" "))
            }
            "holgura" => {
                let (pronto, tarde, _) = tiempos(plan);
                orden(plan).iter().map(|t| format!("{t} {} {} sobra {}", pronto[t], tarde[t], tarde[t] - pronto[t])).collect::<Vec<_>>().join("\n")
            }
            "reparte" => en_turnos(plan, num(a[0]), |hora, _| hora),
            "calendario" => en_turnos(plan, num(a[0]), |hora, acaba| al_reloj(&self.ocupado, hora, acaba)),
            _ => "no conozco esa orden".to_string(),
        }
    }
}

fn num<T: std::str::FromStr + Default>(x: &str) -> T {
    x.parse().unwrap_or_default()
}

fn main() {
    let mut estado = Estado::default();
    for linea in std::io::stdin().lock().lines() {
        let linea = linea.unwrap();
        let partes: Vec<&str> = linea.split_whitespace().collect();
        if partes.is_empty() {
            continue;
        }
        let sale = estado.haz(partes[0], &partes[1..]);
        if !sale.is_empty() {
            println!("{sale}");
        }
    }
}
