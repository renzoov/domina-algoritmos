// Rutas en el mapa de tu ciudad: solución.
use std::cmp::Reverse;
use std::collections::{BTreeMap, BinaryHeap, HashMap, HashSet};
use std::f64::consts::PI;
use std::io::BufRead;
use std::time::Instant;

type Punto = (f64, f64); // latitud y longitud

// @parte metros
// Metros en línea recta sobre la esfera entre dos puntos
fn metros(a: Punto, b: Punto) -> f64 {
    let (lat1, lat2) = (a.0.to_radians(), b.0.to_radians());
    let h = ((lat2 - lat1) / 2.0).sin().powi(2) + lat1.cos() * lat2.cos() * ((b.1 - a.1).to_radians() / 2.0).sin().powi(2);
    2.0 * 6371000.0 * h.sqrt().asin()
}
// @fin

// @parte carga
struct Calle {
    nombre: String,
    ids: Vec<i64>,
    un_sentido: bool,
}

const PARA_COCHES: [&str; 9] = ["motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street", "service"];

// Lo que hay entre comillas detrás de nombre=
fn dato<'a>(linea: &'a str, nombre: &str) -> &'a str {
    let resto = linea.split_once(&format!(" {nombre}=\"")).map_or("", |x| x.1);
    resto.split('"').next().unwrap_or("")
}

fn lee_osm(texto: &str) -> (HashMap<i64, Punto>, Vec<Calle>) {
    let (mut puntos, mut calles) = (HashMap::new(), vec![]);
    let (mut ids, mut marcas) = (vec![], HashMap::new());
    for linea in texto.lines().map(str::trim) {
        if linea.starts_with("<node ") {
            puntos.insert(num(dato(linea, "id")), (num(dato(linea, "lat")), num(dato(linea, "lon"))));
        } else if linea.starts_with("<way ") { // empieza otra: se olvida la anterior
            (ids, marcas) = (vec![], HashMap::new());
        } else if linea.starts_with("<nd ") {
            ids.push(num(dato(linea, "ref")));
        } else if linea.starts_with("<tag ") {
            marcas.insert(dato(linea, "k"), dato(linea, "v"));
        } else if linea.starts_with("</way>") {
            let tipo = marcas.get("highway").copied().unwrap_or("");
            if PARA_COCHES.contains(&tipo.strip_suffix("_link").unwrap_or(tipo)) {
                let nombre = marcas.get("name").copied().unwrap_or("sin nombre").to_string();
                calles.push(Calle { nombre, ids: std::mem::take(&mut ids), un_sentido: marcas.get("oneway") == Some(&"yes") });
            }
        }
    }
    (puntos, calles)
}
// @fin

// @parte grafo
struct Tramo {
    a: i64,
    m: i64,
    calle: usize, // su número en la lista de calles
}

#[derive(Default)]
struct Mapa {
    tramos: BTreeMap<i64, Vec<Tramo>>, // cruce -> a dónde se llega
    puntos: HashMap<i64, Punto>,
    calles: Vec<Calle>,
}

impl Mapa {
    fn nuevo(mut puntos: HashMap<i64, Punto>, calles: Vec<Calle>) -> Self {
        let mut tramos: BTreeMap<i64, Vec<Tramo>> = BTreeMap::new();
        for (calle, c) in calles.iter().enumerate() {
            for par in c.ids.windows(2) {
                let (a, b) = (par[0], par[1]);
                let m = metros(puntos[&a], puntos[&b]).ceil() as i64;
                tramos.entry(a).or_default().push(Tramo { a: b, m, calle });
                let vuelta = tramos.entry(b).or_default(); // aunque no salga nadie, el cruce existe
                if !c.un_sentido {
                    vuelta.push(Tramo { a, m, calle });
                }
            }
        }
        puntos.retain(|i, _| tramos.contains_key(i)); // los que no son de una calle, fuera
        Mapa { tramos, puntos, calles }
    }

    fn cerca(&self, p: Punto) -> (f64, i64) {
        let todos = self.puntos.iter().map(|(&i, &q)| (metros(p, q), i));
        todos.min_by(|x, y| x.0.total_cmp(&y.0).then(x.1.cmp(&y.1))).unwrap_or((0.0, 0))
    }
}
// @fin

// @parte dijkstra
struct Ruta {
    metros: i64,
    mira: usize,
    camino: Vec<i64>,
    calles: Vec<usize>,
}

// El camino más corto de a hasta b. Con falta = 0 es Dijkstra; con los metros en línea recta, A*
fn busca(mapa: &Mapa, a: i64, b: i64, falta: impl Fn(i64) -> i64) -> Option<Ruta> {
    let (mut llevo, mut viene, mut listos) = (HashMap::from([(a, 0)]), HashMap::new(), HashSet::new());
    let mut cola = BinaryHeap::from([Reverse((falta(a), a))]); // con Reverse sale la prioridad menor
    while let Some(Reverse((_, i))) = cola.pop() {
        if !listos.insert(i) {
            continue; // una copia vieja, con más metros
        }
        if i == b {
            break;
        }
        for t in &mapa.tramos[&i] {
            let total = llevo[&i] + t.m;
            if llevo.get(&t.a).is_none_or(|&ya| total < ya) {
                llevo.insert(t.a, total);
                viene.insert(t.a, (i, t.calle));
                cola.push(Reverse((total + falta(t.a), t.a)));
            }
        }
    }
    if !listos.contains(&b) {
        return None;
    }
    let (mut camino, mut calles, mut i) = (vec![b], vec![], b);
    while i != a { // de vuelta, siguiendo de dónde se vino
        let (antes, calle) = viene[&i];
        i = antes;
        camino.push(i);
        calles.push(calle);
    }
    camino.reverse();
    calles.reverse();
    calles.dedup_by_key(|c| &mapa.calles[*c].nombre); // la misma calle seguida, una vez
    Some(Ruta { metros: llevo[&b], mira: listos.len(), camino, calles })
}
// @fin

// @parte a
fn rapida(mapa: &Mapa, a: i64, b: i64) -> Option<Ruta> {
    busca(mapa, a, b, |i| metros(mapa.puntos[&i], mapa.puntos[&b]) as i64)
}
// @fin

// @parte compara
// n por n cruces. Faltan una de cada diez calles y cada cruce está un poco movido
fn ciudad(mut s: i64, n: i64) -> (Mapa, Vec<(i64, i64)>) {
    let mut azar = |tope: i64| {
        s = s * 48271 % 2147483647;
        s % tope
    };
    let mut lugar = |i: i64| i as f64 * 0.001 + azar(400) as f64 / 1e6;
    let puntos = (0..n * n).map(|i| (i, (lugar(i / n), lugar(i % n)))).collect();
    let mut calles = vec![];
    for i in 0..n * n {
        if i % n < n - 1 && azar(10) > 0 {
            calles.push(Calle { nombre: "fila".to_string(), ids: vec![i, i + 1], un_sentido: false });
        }
        if i < n * n - n && azar(10) > 0 {
            calles.push(Calle { nombre: "columna".to_string(), ids: vec![i, i + n], un_sentido: false });
        }
    }
    let pares = (0..50).map(|_| (azar(n * n), azar(n * n))).collect();
    (Mapa::nuevo(puntos, calles), pares)
}

fn compara(s: i64, n: i64) -> (String, f64, f64) {
    let (mapa, mut pares) = ciudad(s, n);
    pares.retain(|(a, b)| mapa.tramos.contains_key(a) && mapa.tramos.contains_key(b));
    let mide = |metodo: &dyn Fn(i64, i64) -> Option<Ruta>| {
        let t = Instant::now();
        let rutas: Vec<Ruta> = pares.iter().filter_map(|&(a, b)| metodo(a, b)).collect();
        let ms = t.elapsed().as_secs_f64() * 1000.0 / pares.len() as f64;
        let media = rutas.iter().map(|r| r.mira).sum::<usize>() / rutas.len();
        (rutas.iter().map(|r| r.metros).collect::<Vec<_>>(), media, ms)
    };
    let (d, media_d, ms_d) = mide(&|a, b| busca(&mapa, a, b, |_| 0));
    let (r, media_r, ms_r) = mide(&|a, b| rapida(&mapa, a, b));
    let iguales = if d == r { "mismos metros" } else { "DISTINTO" };
    (format!("dijkstra mira {media_d}, a* mira {media_r}, {iguales}"), ms_d, ms_r)
}
// @fin

// @parte svg
fn svg(mapa: &Mapa, a: i64, b: i64) -> String {
    let menor = |xs: &[f64]| xs.iter().copied().fold(f64::INFINITY, f64::min);
    let mayor = |xs: &[f64]| xs.iter().copied().fold(f64::NEG_INFINITY, f64::max);
    let (lats, lons): (Vec<f64>, Vec<f64>) = mapa.puntos.values().copied().unzip();
    let (oeste, norte) = (menor(&lons), mayor(&lats));
    let encoge = (lats.iter().sum::<f64>() / lats.len() as f64 * PI / 180.0).cos(); // un grado de longitud mide menos lejos del ecuador
    let escala = 560.0 / ((mayor(&lons) - oeste) * encoge).max(norte - menor(&lats));
    let linea = |ids: &[i64], color: &str, ancho: u32| {
        let xy = |i: &i64| {
            let (lat, lon) = mapa.puntos[i];
            format!("{:.0},{:.0}", 20.0 + (lon - oeste) * encoge * escala, 20.0 + (norte - lat) * escala)
        };
        let xy: Vec<String> = ids.iter().map(xy).collect();
        format!(r#"<polyline points="{}" fill="none" stroke="{color}" stroke-width="{ancho}"/>"#, xy.join(" "))
    };
    let mut sale = vec![r##"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" style="background:#0b090f">"##.to_string()];
    sale.extend(mapa.calles.iter().map(|c| linea(&c.ids, "#8a83a0", 3)));
    sale.extend(busca(mapa, a, b, |_| 0).map(|r| linea(&r.camino, "#b6ff00", 7)));
    sale.push("</svg>".to_string());
    sale.join("\n")
}
// @fin

#[derive(Default)]
struct Estado {
    mapa: Mapa,
}

impl Estado {
    fn cuenta(&self, ruta: Option<Ruta>) -> String {
        let Some(r) = ruta else { return "no hay ruta".to_string() };
        let camino: Vec<String> = r.camino.iter().map(|i| i.to_string()).collect();
        let calles: Vec<&str> = r.calles.iter().map(|&c| self.mapa.calles[c].nombre.as_str()).collect();
        format!("{} m, mira {}\n{}\n{}", r.metros, r.mira, camino.join(" "), calles.join(", "))
    }

    fn vecinos(&self, a: i64) -> String {
        let mut tramos: Vec<&Tramo> = self.mapa.tramos[&a].iter().collect();
        tramos.sort_by_key(|t| t.a);
        let sale: Vec<String> = tramos.iter().map(|t| format!("{} {} m {}", t.a, t.m, self.mapa.calles[t.calle].nombre)).collect();
        if sale.is_empty() { "ninguno".to_string() } else { sale.join("\n") }
    }

    fn haz(&mut self, orden: &str, a: &[&str]) -> String {
        let mapa = &self.mapa;
        match orden {
            "carga" => {
                let (puntos, calles) = lee_osm(&std::fs::read_to_string(a[0]).expect("no se puede leer el mapa"));
                self.mapa = Mapa::nuevo(puntos, calles);
                format!("{} calles", self.mapa.calles.len())
            }
            "metros" => format!("{:.0}", metros(mapa.puntos[&num(a[0])], mapa.puntos[&num(a[1])]).ceil()),
            "vecinos" => self.vecinos(num(a[0])),
            "estado" => format!("{} cruces, {} tramos", mapa.tramos.len(), mapa.tramos.values().map(Vec::len).sum::<usize>()),
            "cerca" => {
                let (m, i) = mapa.cerca((num(a[0]), num(a[1])));
                format!("{i} a {:.0} m", m.ceil())
            }
            "ruta" => self.cuenta(busca(mapa, num(a[0]), num(a[1]), |_| 0)),
            "rapida" => self.cuenta(rapida(mapa, num(a[0]), num(a[1]))),
            "compara" => compara(num(a[0]), num(a[1])).0,
            "mide" => {
                let (sale, d, r) = compara(num(a[0]), num(a[1]));
                format!("{sale}\ndijkstra {d:.2} ms, a* {r:.2} ms por ruta")
            }
            "svg" => svg(mapa, num(a[0]), num(a[1])),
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
