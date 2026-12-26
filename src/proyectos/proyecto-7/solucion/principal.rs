// Laberintos y sudokus: solución.
use std::collections::{HashMap, HashSet};
use std::io::BufRead;

struct Azar(i64);

impl Azar {
    fn hasta(&mut self, tope: usize) -> usize {
        self.0 = self.0 * 48271 % 2147483647;
        self.0 as usize % tope
    }
}

// @parte laberinto
// Las celdas se numeran por filas. De cada una se guarda a cuáles se puede pasar
#[derive(Default)]
struct Laberinto {
    filas: usize,
    columnas: usize,
    pasa: Vec<HashSet<usize>>,
    pasos: Vec<String>, // para la animación
}

impl Laberinto {
    fn nuevo(filas: usize, columnas: usize) -> Self {
        Laberinto { filas, columnas, pasa: vec![HashSet::new(); filas * columnas], pasos: vec![] }
    }

    // Arriba, derecha, abajo, izquierda: las que caen dentro
    fn vecinas(&self, i: usize) -> Vec<usize> {
        let (f, c, mut sale) = (i / self.columnas, i % self.columnas, vec![]);
        if f > 0 {
            sale.push(i - self.columnas);
        }
        if c + 1 < self.columnas {
            sale.push(i + 1);
        }
        if f + 1 < self.filas {
            sale.push(i + self.columnas);
        }
        if c > 0 {
            sale.push(i - 1);
        }
        sale
    }

    fn abre(&mut self, a: usize, b: usize) {
        self.pasa[a].insert(b);
        self.pasa[b].insert(a);
        self.pasos.push(format!("abre {a} {b}"));
    }

    fn dibuja(&self, camino: &[usize]) -> String {
        let mut sale = vec![format!("+{}", "---+".repeat(self.columnas))];
        for f in 0..self.filas {
            let (mut celdas, mut suelo) = ("|".to_string(), "+".to_string());
            for i in f * self.columnas..(f + 1) * self.columnas {
                celdas += if camino.contains(&i) { " o " } else { "   " };
                celdas += if self.pasa[i].contains(&(i + 1)) { " " } else { "|" };
                suelo += if self.pasa[i].contains(&(i + self.columnas)) { "   +" } else { "---+" };
            }
            sale.extend([celdas, suelo]);
        }
        sale.join("\n")
    }
}
// @fin

// @parte dfs
// Cava por donde pueda; si se queda sin salida, retrocede
fn con_dfs(azar: &mut Azar, filas: usize, columnas: usize) -> Laberinto {
    let (mut lab, mut vistas, mut pila) = (Laberinto::nuevo(filas, columnas), HashSet::from([0]), vec![0]);
    while let Some(&i) = pila.last() {
        let mut libres = lab.vecinas(i);
        libres.retain(|j| !vistas.contains(j));
        if libres.is_empty() {
            pila.pop();
            continue;
        }
        let j = libres[azar.hasta(libres.len())];
        lab.abre(i, j);
        vistas.insert(j);
        pila.push(j);
    }
    lab
}
// @fin

// @parte kruskal
fn jefe(padre: &mut [usize], mut i: usize) -> usize {
    while padre[i] != i {
        padre[i] = padre[padre[i]];
        i = padre[i];
    }
    i
}

// Baraja las paredes. Tira cada una si separa dos zonas que aún no se tocan
fn con_kruskal(azar: &mut Azar, filas: usize, columnas: usize) -> Laberinto {
    let mut lab = Laberinto::nuevo(filas, columnas);
    let mut padre: Vec<usize> = (0..filas * columnas).collect();
    let mut paredes = vec![];
    for &i in &padre {
        paredes.extend(lab.vecinas(i).into_iter().filter(|&j| j > i).map(|j| (i, j)));
    }
    for i in (1..paredes.len()).rev() {
        paredes.swap(i, azar.hasta(i + 1));
    }
    for (a, b) in paredes {
        let (x, y) = (jefe(&mut padre, a), jefe(&mut padre, b));
        if x != y {
            padre[x] = y;
            lab.abre(a, b);
        }
    }
    lab
}
// @fin

// @parte bfs
// De la primera celda a la última. Devuelve el camino y las celdas miradas, en orden
fn resuelve(lab: &Laberinto) -> (Vec<usize>, Vec<usize>) {
    let (meta, mut viene, mut cola, mut n) = (lab.pasa.len() - 1, HashMap::new(), vec![0], 0);
    while cola[n] != meta { // la cola no se vacía: basta con avanzar por ella
        let i = cola[n];
        for j in lab.vecinas(i) {
            if j != 0 && lab.pasa[i].contains(&j) && !viene.contains_key(&j) {
                viene.insert(j, i);
                cola.push(j);
            }
        }
        n += 1;
    }
    let mut camino: Vec<usize> = std::iter::successors(Some(meta), |i| viene.get(i).copied()).collect(); // hasta la 0, que no viene de nadie
    camino.reverse();
    cola.truncate(n + 1);
    (camino, cola)
}
// @fin

fn callejones(lab: &Laberinto) -> usize {
    lab.pasa.iter().filter(|p| p.len() == 1).count()
}

type Genera = fn(&mut Azar, usize, usize) -> Laberinto;

// @parte compara
fn compara(azar: &mut Azar, n: usize) -> String {
    let mut uno = |nombre: &str, genera: Genera| {
        let (mut camino, mut cierres, mut mira) = (0, 0, 0);
        for _ in 0..20 {
            let lab = genera(azar, n, n);
            let r = resuelve(&lab);
            camino += r.0.len();
            mira += r.1.len();
            cierres += callejones(&lab);
        }
        format!("{nombre}: camino {}, callejones {}%, mira {}", camino / 20, 100 * cierres / (20 * n * n), mira / 20)
    };
    [uno("dfs", con_dfs), uno("kruskal", con_kruskal)].join("\n")
}
// @fin

// @parte sudoku
struct Sudoku {
    g: Vec<u32>,
    puestos: usize,
    pasos: Vec<String>,
}

impl Sudoku {
    fn lee(texto: &str) -> Self {
        Sudoku { g: texto.chars().map(|c| c.to_digit(10).unwrap_or(0)).collect(), puestos: 0, pasos: vec![] }
    }

    // ¿Puede ir x en la casilla i? Mira su fila, su columna y su cuadro
    fn cabe(&self, i: usize, x: u32) -> bool {
        let (f, c) = (i / 9, i % 9);
        let (f0, c0) = (f - f % 3, c - c % 3);
        (0..9).all(|k| self.g[f * 9 + k] != x && self.g[k * 9 + c] != x && self.g[(f0 + k / 3) * 9 + c0 + k % 3] != x)
    }

    fn resuelve(&mut self, desde: usize) -> bool {
        let Some(i) = (desde..81).find(|&i| self.g[i] == 0) else { return true };
        for x in 1..=9 {
            if !self.cabe(i, x) {
                continue;
            }
            self.g[i] = x;
            self.puestos += 1;
            if self.resuelve(i + 1) {
                return true;
            }
            self.g[i] = 0; // vuelta atrás
        }
        false
    }
    // @fin

    // @parte rapido
    // La casilla vacía con menos opciones, o nada si el tablero está lleno
    fn mas_clara(&self) -> Option<(usize, Vec<u32>)> {
        let vacias = (0..81).filter(|&i| self.g[i] == 0);
        vacias.map(|i| (i, (1..=9).filter(|&x| self.cabe(i, x)).collect::<Vec<_>>())).min_by_key(|x| x.1.len())
    }

    fn rapido(&mut self) -> bool {
        let Some((i, caben)) = self.mas_clara() else { return true };
        for x in caben { // si no hay ninguna, se vuelve atrás ya
            self.g[i] = x;
            self.puestos += 1;
            self.pasos.push(format!("pon {i} {x}"));
            if self.rapido() {
                return true;
            }
            self.g[i] = 0;
            self.pasos.push(format!("quita {i}"));
        }
        false
    }
    // @fin

    // @parte soluciones
    // Cuántas soluciones hay, sin pasar de tope
    fn cuenta(&mut self, tope: usize) -> usize {
        let Some((i, caben)) = self.mas_clara() else { return 1 };
        let mut hay = 0;
        for x in caben {
            if hay >= tope {
                break;
            }
            self.g[i] = x;
            hay += self.cuenta(tope - hay);
            self.g[i] = 0;
        }
        hay
    }
    // @fin

    // ¿Hay ya dos números iguales que se ven?
    fn choca(&mut self) -> bool {
        (0..81).any(|i| {
            let x = std::mem::take(&mut self.g[i]); // se aparta un momento para no verse a sí mismo
            let choca = x > 0 && !self.cabe(i, x);
            self.g[i] = x;
            choca
        })
    }

    fn dibuja(&self) -> String {
        let tres = |xs: &[u32]| xs.iter().map(|x| x.to_string()).collect::<String>();
        let fila = |xs: &[u32]| xs.chunks(3).map(tres).collect::<Vec<_>>().join(" ");
        self.g.chunks(9).map(fila).collect::<Vec<_>>().join("\n")
    }
}

#[derive(Default)]
struct Estado {
    actual: Laberinto,
}

impl Estado {
    fn genera(&mut self, cual: &str, a: &[&str]) -> String {
        let hace: Genera = if cual == "dfs" { con_dfs } else { con_kruskal };
        self.actual = hace(&mut Azar(num(a[0])), num(a[1]), num(a[2]));
        self.actual.dibuja(&[])
    }

    fn haz(&mut self, orden: &str, a: &[&str]) -> String {
        match orden {
            "dfs" | "kruskal" => self.genera(orden, a),
            "datos" => {
                let pasillos = self.actual.pasa.iter().map(|p| p.len()).sum::<usize>() / 2;
                format!("pasillos {pasillos}, callejones {}", callejones(&self.actual))
            }
            "resuelve" => {
                let (camino, miradas) = resuelve(&self.actual);
                format!("camino {}, mira {}\n{}", camino.len(), miradas.len(), self.actual.dibuja(&camino))
            }
            "compara" => compara(&mut Azar(num(a[0])), num(a[1])),
            "sudoku" | "rapido" => {
                let mut s = Sudoku::lee(a[0]);
                let bien = !s.choca() && if orden == "sudoku" { s.resuelve(0) } else { s.rapido() };
                if bien { format!("{}\npuestos {}", s.dibuja(), s.puestos) } else { "sin solucion".to_string() }
            }
            "soluciones" => {
                let mut s = Sudoku::lee(a[0]);
                let hay = if s.choca() { 0 } else { s.cuenta(2) };
                ["ninguna", "una", "varias"][hay].to_string()
            }
            "graba" => {
                self.genera(a[0], &a[1..]);
                let (camino, miradas) = resuelve(&self.actual);
                let mut sale = vec![format!("laberinto {} {}", a[2], a[3])];
                sale.extend_from_slice(&self.actual.pasos);
                sale.extend(miradas.iter().map(|i| format!("mira {i}")));
                let camino: Vec<String> = camino.iter().map(|i| i.to_string()).collect();
                sale.push(format!("camino {}", camino.join(" ")));
                sale.join("\n")
            }
            "graba-sudoku" => {
                let mut s = Sudoku::lee(a[0]);
                s.rapido();
                [vec![format!("sudoku {}", a[0])], s.pasos].concat().join("\n")
            }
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
