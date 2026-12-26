// Comparador de textos como el de Git: solución.
use std::fs;
use std::io::BufRead;
use std::time::Instant;

// @parte comun
// t[i][j]: cuántas líneas comunes hay desde a[i] y b[j] hasta el final
fn tabla(a: &[String], b: &[String]) -> Vec<Vec<usize>> {
    let mut t = vec![vec![0; b.len() + 1]; a.len() + 1];
    for i in (0..a.len()).rev() {
        for j in (0..b.len()).rev() {
            t[i][j] = if a[i] == b[j] { t[i + 1][j + 1] + 1 } else { t[i + 1][j].max(t[i][j + 1]) };
        }
    }
    t
}

fn comun(a: &[String], b: &[String]) -> Vec<String> {
    let (t, mut sale, mut i, mut j) = (tabla(a, b), vec![], 0, 0);
    while i < a.len() && j < b.len() {
        if a[i] == b[j] {
            sale.push(a[i].clone());
            i += 1;
            j += 1;
        } else if t[i + 1][j] >= t[i][j + 1] {
            i += 1;
        } else {
            j += 1;
        }
    }
    sale
}
// @fin

type Renglon = (char, String); // '=', '-' o '+', y la línea

// @parte myers
// Hasta dónde se llega en cada diagonal. Las hay negativas: la k se guarda en la casilla k + centro
struct Avance {
    casillas: Vec<isize>,
    centro: isize,
}

impl Avance {
    fn en(&self, k: isize) -> isize {
        self.casillas[(k + self.centro) as usize]
    }
    // ¿Se llega a la diagonal k bajando (línea nueva) o yendo a la derecha (línea fuera)?
    fn baja(&self, k: isize, d: isize) -> bool {
        k == -d || (k != d && self.en(k - 1) < self.en(k + 1))
    }
    // Una copia de las diagonales que hacen falta para el paso d
    fn foto(&self, d: isize) -> Avance {
        let (desde, hasta) = ((self.centro - d - 1) as usize, (self.centro + d + 1) as usize);
        Avance { casillas: self.casillas[desde..=hasta].to_vec(), centro: d + 1 }
    }
}

// El guion más corto y cuántos pasos dio
fn myers(a: &[String], b: &[String]) -> (Vec<Renglon>, usize) {
    let (n, m) = (a.len() as isize, b.len() as isize);
    let mut v = Avance { casillas: vec![0; 2 * (n + m) as usize + 3], centro: n + m + 1 };
    let (mut fotos, mut pasos) = (vec![], 0);
    for d in 0.. {
        fotos.push(v.foto(d)); // hasta dónde se llegaba con d - 1 cambios
        for k in (-d..=d).step_by(2) {
            let mut x = if v.baja(k, d) { v.en(k + 1) } else { v.en(k - 1) + 1 };
            while x < n && x - k < m && a[x as usize] == b[(x - k) as usize] { // las líneas iguales salen gratis
                x += 1;
                pasos += 1;
            }
            v.casillas[(k + v.centro) as usize] = x;
            pasos += 1;
            if x >= n && x - k >= m {
                return (vuelve(a, b, &fotos), pasos);
            }
        }
    }
    unreachable!("con n + m cambios siempre se llega")
}

// Del final al principio, deshaciendo cada paso con las fotos
fn vuelve(a: &[String], b: &[String], fotos: &[Avance]) -> Vec<Renglon> {
    let (mut sale, mut x, mut y) = (vec![], a.len() as isize, b.len() as isize);
    for (d, v) in fotos.iter().enumerate().rev() {
        let k = x - y;
        let antes = if v.baja(k, d as isize) { k + 1 } else { k - 1 };
        let px = v.en(antes);
        let py = px - antes;
        while x > px && y > py && x > 0 && y > 0 {
            x -= 1;
            y -= 1;
            sale.push(('=', a[x as usize].clone()));
        }
        if d > 0 {
            sale.push(if x == px { ('+', b[py as usize].clone()) } else { ('-', a[px as usize].clone()) });
            (x, y) = (px, py);
        }
    }
    sale.reverse();
    sale
}
// @fin

// @parte diff
struct Trozo {
    va: usize,
    na: usize,
    vb: usize,
    nb: usize,
    renglones: Vec<String>,
}

// Cuántos renglones no son de ese tipo
fn cuenta(guion: &[Renglon], fuera: char) -> usize {
    guion.iter().filter(|r| r.0 != fuera).count()
}

// Parte el guion en trozos con cambios
fn trozos(guion: &[Renglon], contexto: usize) -> Vec<Trozo> {
    let mut grupos: Vec<(usize, usize)> = vec![];
    for (i, _) in guion.iter().enumerate().filter(|(_, r)| r.0 != '=') {
        match grupos.last_mut() {
            Some(ultimo) if i - ultimo.1 <= 2 * contexto + 1 => ultimo.1 = i, // dos cambios cercanos comparten trozo
            _ => grupos.push((i, i)),
        }
    }
    let trozo = |(primero, ultimo): (usize, usize)| {
        let desde = primero.saturating_sub(contexto);
        let (antes, dentro) = (&guion[..desde], &guion[desde..guion.len().min(ultimo + contexto + 1)]);
        let (na, nb) = (cuenta(dentro, '+'), cuenta(dentro, '-'));
        let renglones = dentro.iter().map(|(que, linea)| format!("{}{linea}", if *que == '=' { ' ' } else { *que })).collect();
        Trozo { va: cuenta(antes, '+') + na.min(1), na, vb: cuenta(antes, '-') + nb.min(1), nb, renglones }
    };
    grupos.into_iter().map(trozo).collect()
}

fn escribe_diff(ts: &[Trozo]) -> String {
    if ts.is_empty() {
        return "sin cambios".to_string();
    }
    let mut sale = vec!["--- viejo".to_string(), "+++ nuevo".to_string()];
    for t in ts {
        sale.push(format!("@@ -{},{} +{},{} @@", t.va, t.na, t.vb, t.nb));
        sale.extend_from_slice(&t.renglones);
    }
    sale.join("\n")
}
// @fin

// @parte palabras
fn palabras(vieja: &str, nueva: &str) -> String {
    let parte = |x: &str| x.split_whitespace().map(String::from).collect::<Vec<_>>();
    let mut grupos: Vec<Renglon> = vec![];
    for (que, palabra) in myers(&parte(vieja), &parte(nueva)).0 {
        match grupos.last_mut() {
            Some(g) if g.0 == que => g.1 = format!("{} {palabra}", g.1), // palabras seguidas del mismo tipo, juntas
            _ => grupos.push((que, palabra)),
        }
    }
    let forma = |(que, ps): &Renglon| match que {
        '-' => format!("[-{ps}-]"),
        '+' => format!("{{+{ps}+}}"),
        _ => ps.clone(),
    };
    grupos.iter().map(forma).collect::<Vec<_>>().join(" ")
}
// @fin

// @parte aplica
// Los cuatro números de una cabecera: @@ -va,na +vb,nb @@
fn cabeza(linea: &str) -> Option<Trozo> {
    let (vieja, nueva) = linea.strip_prefix("@@ -")?.split_once(" @@")?.0.split_once(" +")?;
    let ((va, na), (vb, nb)) = (vieja.split_once(',')?, nueva.split_once(',')?);
    Some(Trozo { va: va.parse().ok()?, na: na.parse().ok()?, vb: vb.parse().ok()?, nb: nb.parse().ok()?, renglones: vec![] })
}

fn lee_parche(lineas: &[String]) -> Vec<Trozo> {
    let mut ts: Vec<Trozo> = vec![];
    for linea in lineas {
        if let Some(t) = cabeza(linea) {
            ts.push(t);
        } else if let Some(t) = ts.last_mut() { // las dos primeras líneas son los nombres
            t.renglones.push(linea.clone());
        }
    }
    ts
}

fn al_reves(ts: &[Trozo]) -> Vec<Trozo> {
    let gira = |r: &String| match r.split_at(1) {
        ("-", linea) => format!("+{linea}"),
        ("+", linea) => format!("-{linea}"),
        _ => r.clone(),
    };
    ts.iter().map(|t| Trozo { va: t.vb, na: t.nb, vb: t.va, nb: t.na, renglones: t.renglones.iter().map(gira).collect() }).collect()
}

// Los renglones de un trozo que no son de ese tipo, sin su primera letra
fn sin(t: &Trozo, fuera: char) -> Vec<String> {
    t.renglones.iter().filter(|r| !r.starts_with(fuera)).map(|r| r[1..].to_string()).collect()
}

// Las líneas nuevas y los avisos o, si un trozo no encaja, el motivo
fn aplica(lineas: &[String], ts: &[Trozo]) -> Result<(Vec<String>, Vec<String>), String> {
    let (mut sale, mut avisos, mut usadas, mut movido) = (vec![], vec![], 0, 0);
    for (i, t) in ts.iter().enumerate() {
        let (busca, espera) = (sin(t, '+'), t.va as isize - t.na.min(1) as isize + movido);
        let encaja = |p: isize| p >= usadas as isize && lineas[p as usize..].starts_with(&busca);
        let sitios = (0..=lineas.len() as isize).flat_map(|lejos| [espera - lejos, espera + lejos]);
        let Some(donde) = sitios.filter(|&p| p <= lineas.len() as isize).find(|&p| encaja(p)) else {
            return Err(format!("el trozo {} no encaja", i + 1));
        };
        if donde != espera {
            avisos.push(format!("trozo {} movido {}", i + 1, donde - espera));
        }
        movido += donde - espera;
        sale.extend_from_slice(&lineas[usadas..donde as usize]);
        sale.extend(sin(t, '-'));
        usadas = donde as usize + t.na;
    }
    sale.extend_from_slice(&lineas[usadas..]);
    Ok((sale, avisos))
}
// @fin

// @parte azar
fn azar(mut s: i64, n: usize) -> String {
    let mut dado = |tope: i64| {
        s = s * 48271 % 2147483647;
        s % tope
    };
    let mut texto = || (0..dado(12)).map(|_| dado(3).to_string()).collect::<Vec<_>>();
    for vez in 0..n {
        let (a, b) = (texto(), texto());
        let guion = myers(&a, &b).0;
        let ts = lee_parche(&en_lineas(&escribe_diff(&trozos(&guion, vez % 4))));
        let mal = if cuenta(&guion, '=') != a.len() + b.len() - 2 * comun(&a, &b).len() {
            "minimo"
        } else if aplica(&a, &ts) != Ok((b.clone(), vec![])) {
            "aplica"
        } else if aplica(&b, &al_reves(&ts)) != Ok((a.clone(), vec![])) {
            "deshace"
        } else {
            continue;
        };
        return format!("falla {mal}: {} | {}", a.join(" "), b.join(" "));
    }
    "bien".to_string()
}
// @fin

// @parte compara
fn textos(mut s: i64, n: usize, c: usize) -> (Vec<String>, Vec<String>) {
    let mut dado = |tope: usize| {
        s = s * 48271 % 2147483647;
        s as usize % tope
    };
    let a: Vec<String> = (0..n).map(|_| format!("linea {}", dado(1000))).collect();
    let mut b = a.clone();
    for i in 0..c {
        b[dado(n)] = format!("cambio {i}");
    }
    (a, b)
}

fn compara(s: i64, n: usize, c: usize, tiempos: bool) -> String {
    let (a, b) = textos(s, n, c);
    let t = Instant::now();
    std::hint::black_box(tabla(&a, &b)); // para que el compilador no se la salte
    let t1 = t.elapsed().as_secs_f64() * 1000.0;
    let t = Instant::now();
    let (guion, pasos) = myers(&a, &b);
    let t2 = t.elapsed().as_secs_f64() * 1000.0;
    let sale = format!("tabla {} casillas, myers {pasos} pasos, {} cambios", n * n, cuenta(&guion, '='));
    if tiempos { format!("{sale}\ntabla {t1:.1} ms, myers {t2:.1} ms") } else { sale }
}
// @fin

fn en_lineas(texto: &str) -> Vec<String> {
    texto.lines().map(String::from).collect()
}
fn lee(archivo: &str) -> Vec<String> {
    en_lineas(&fs::read_to_string(archivo).expect("no se puede leer el archivo"))
}
fn escribe(archivo: &str, texto: String) {
    fs::write(archivo, texto + "\n").expect("no se puede escribir el archivo");
}

fn con_parche(archivo: &str, destino: &str, ts: &[Trozo]) -> String {
    match aplica(&lee(archivo), ts) {
        Err(motivo) => motivo,
        Ok((sale, avisos)) => {
            escribe(destino, sale.join("\n"));
            [vec![format!("trozos aplicados: {}", ts.len())], avisos].concat().join("\n")
        }
    }
}

#[derive(Default)]
struct Estado {
    viejo: Vec<String>,
    nuevo: Vec<String>,
}

impl Estado {
    fn haz(&mut self, orden: &str, a: &[&str]) -> String {
        let todo = a.join(" ");
        match orden {
            "viejo" => self.viejo.push(todo),
            "nuevo" => self.nuevo.push(todo),
            "limpia" => *self = Estado::default(),
            _ => return self.responde(orden, a, &todo),
        }
        String::new()
    }

    fn responde(&self, orden: &str, a: &[&str], todo: &str) -> String {
        match orden {
            "comun" => {
                let c = comun(&self.viejo, &self.nuevo);
                [vec![c.len().to_string()], c].concat().join("\n")
            }
            "myers" => {
                let guion = myers(&self.viejo, &self.nuevo).0;
                let tipos: String = guion.iter().map(|r| r.0).collect();
                format!("{} cambios\n{tipos}", cuenta(&guion, '=')).trim().to_string()
            }
            "diff" => escribe_diff(&trozos(&myers(&self.viejo, &self.nuevo).0, num(a[0]))),
            "palabras" => {
                let (vieja, nueva) = todo.split_once('|').unwrap_or((todo, ""));
                palabras(vieja, nueva)
            }
            "crea" => {
                let ts = trozos(&myers(&lee(a[0]), &lee(a[1])).0, 3);
                escribe(a[2], escribe_diff(&ts));
                format!("trozos: {}", ts.len())
            }
            "aplica" => con_parche(a[0], a[2], &lee_parche(&lee(a[1]))),
            "deshace" => con_parche(a[0], a[2], &al_reves(&lee_parche(&lee(a[1])))),
            "iguales" => if lee(a[0]) == lee(a[1]) { "si" } else { "no" }.to_string(),
            "compara" | "mide" => compara(num(a[0]), num(a[1]), num(a[2]), orden == "mide"),
            "azar" => azar(num(a[0]), num(a[1])),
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
