// Compresor de archivos: solución.
use std::cmp::Reverse;
use std::collections::{BTreeMap, BinaryHeap, HashMap};
use std::fs;
use std::io::{BufRead, Write};
use std::process::{Command, Stdio};
use std::time::Instant;

// @parte bytes
fn dos(b: u8) -> String {
    format!("{b:02x}")
}
// Un byte, para leerlo: la letra si se puede ver, y si no, en hexadecimal
fn nombre(b: u8) -> String {
    if (33..=126).contains(&b) { (b as char).to_string() } else { dos(b) }
}
fn hexadecimal(datos: &[u8]) -> String {
    datos.iter().map(|&b| dos(b)).collect()
}
fn desde_hexadecimal(texto: &str) -> Vec<u8> {
    (0..texto.len() / 2).map(|i| u8::from_str_radix(&texto[2 * i..2 * i + 2], 16).unwrap_or(0)).collect()
}
// @fin

// @parte huffman
// De cada byte que aparece, cuántos bits mide su código
fn largos(datos: &[u8]) -> BTreeMap<u8, usize> {
    let mut veces: BTreeMap<u8, usize> = BTreeMap::new();
    for &b in datos {
        *veces.entry(b).or_default() += 1;
    }
    let mut largo: BTreeMap<u8, usize> = veces.keys().map(|&b| (b, (veces.len() == 1) as usize)).collect();
    // sale el de menos veces y, si empatan, el de menor turno
    let mut monton: BinaryHeap<_> = veces.iter().map(|(&b, &v)| Reverse((v, b as usize, vec![b]))).collect();
    for turno in 256.. {
        if monton.len() < 2 {
            break;
        }
        let (Reverse(a), Reverse(b)) = (monton.pop().unwrap(), monton.pop().unwrap());
        let hojas = [a.2, b.2].concat();
        for h in &hojas {
            *largo.get_mut(h).unwrap() += 1; // todos bajan un piso
        }
        monton.push(Reverse((a.0 + b.0, turno, hojas)));
    }
    largo
}

// Los códigos, solo a partir de los largos: por orden, sumando uno
fn codigos(largo: &BTreeMap<u8, usize>) -> Vec<(u8, String)> {
    let mut orden: Vec<(usize, u8)> = largo.iter().map(|(&b, &n)| (n, b)).collect();
    orden.sort();
    let (mut sale, mut codigo, mut antes) = (vec![], 0u64, 0);
    for (n, b) in orden {
        codigo <<= n - antes;
        sale.push((b, format!("{codigo:0n$b}")));
        codigo += 1;
        antes = n;
    }
    sale
}
// @fin

// @parte lz77
const VENTANA: usize = 4096;
const MINIMO: usize = 3;
const MAXIMO: usize = 18;
const INTENTOS: usize = 64;

#[derive(Clone, Copy)]
enum Ficha {
    Suelto(u8),
    Copia { distancia: usize, largo: usize },
}
use Ficha::{Copia, Suelto};

fn fichas(datos: &[u8]) -> Vec<Ficha> {
    let mut vistos: HashMap<&[u8], Vec<usize>> = HashMap::new(); // trío de bytes -> posiciones
    let (mut sale, mut i) = (vec![], 0);
    while i < datos.len() {
        let (mut mejor, mut distancia) = (0, 0);
        let donde = datos.get(i..i + 3).and_then(|trio| vistos.get(trio)).map_or(&[][..], |x| x);
        for &k in donde.iter().rev().take(INTENTOS).take_while(|&&k| i - k <= VENTANA) {
            let n = (0..MAXIMO.min(datos.len() - i)).take_while(|n| datos[k + n] == datos[i + n]).count();
            if n > mejor {
                (mejor, distancia) = (n, i - k);
            }
        }
        let avanza = if mejor >= MINIMO { mejor } else { 1 };
        sale.push(if mejor >= MINIMO { Copia { distancia, largo: mejor } } else { Suelto(datos[i]) });
        for k in i..i + avanza {
            if let Some(trio) = datos.get(k..k + 3) {
                vistos.entry(trio).or_default().push(k);
            }
        }
        i += avanza;
    }
    sale
}

fn deshace(fichas: &[Ficha]) -> Vec<u8> {
    let mut sale = vec![];
    for &f in fichas {
        match f {
            Suelto(b) => sale.push(b),
            Copia { distancia, largo } => for _ in 0..largo {
                sale.push(sale[sale.len() - distancia]); // byte a byte: la copia puede pisarse a sí misma
            },
        }
    }
    sale
}
// @fin

// @parte junta
// Grupos de 8 fichas. Delante, un byte que dice cuáles son copias
fn lz_a_bytes(datos: &[u8]) -> Vec<u8> {
    let mut sale = vec![];
    for ocho in fichas(datos).chunks(8) {
        let marca = sale.len();
        sale.push(0);
        for (k, f) in ocho.iter().enumerate() {
            match f {
                Suelto(b) => sale.push(*b),
                Copia { distancia, largo } => {
                    sale[marca] |= 1 << k;
                    let junto = (distancia - 1) << 4 | (largo - MINIMO); // 12 bits de distancia y 4 de largo
                    sale.extend((junto as u16).to_be_bytes());
                }
            }
        }
    }
    sale
}

fn bytes_a_lz(datos: &[u8]) -> Vec<u8> {
    let (mut fs, mut i) = (vec![], 0);
    while i < datos.len() {
        let marca = datos[i];
        i += 1;
        for k in 0..8 {
            if i == datos.len() {
                break;
            }
            if marca >> k & 1 == 0 {
                fs.push(Suelto(datos[i]));
                i += 1;
            } else {
                let junto = u16::from_be_bytes([datos[i], datos[i + 1]]) as usize;
                fs.push(Copia { distancia: (junto >> 4) + 1, largo: (junto & 15) + MINIMO });
                i += 2;
            }
        }
    }
    deshace(&fs)
}

// Cuántos bytes son, la tabla de largos y los bits, de ocho en ocho
fn huff_a_bytes(datos: &[u8]) -> Vec<u8> {
    let mut sale = (datos.len() as u32).to_be_bytes().to_vec();
    if datos.is_empty() {
        return sale;
    }
    let largo = largos(datos);
    let codigo: HashMap<u8, String> = codigos(&largo).into_iter().collect();
    sale.push((largo.len() - 1) as u8);
    for (&b, &n) in &largo {
        sale.extend([b, n as u8]);
    }
    let bits: Vec<u8> = datos.iter().flat_map(|b| codigo[b].bytes()).collect();
    for ocho in bits.chunks(8) {
        let byte = ocho.iter().fold(0, |x, bit| x << 1 | (bit - b'0'));
        sale.push(byte << (8 - ocho.len())); // se rellena hasta completar el último byte
    }
    sale
}

fn bytes_a_huff(datos: &[u8]) -> Vec<u8> {
    let total = u32::from_be_bytes([datos[0], datos[1], datos[2], datos[3]]) as usize;
    if total == 0 {
        return vec![];
    }
    let fin = 5 + 2 * (datos[4] as usize + 1);
    let largo = datos[5..fin].chunks(2).map(|par| (par[0], par[1] as usize)).collect();
    let de_codigo: HashMap<String, u8> = codigos(&largo).into_iter().map(|(b, c)| (c, b)).collect();
    let (mut sale, mut llevo) = (vec![], String::new());
    for byte in &datos[fin..] {
        for bit in format!("{byte:08b}").chars() {
            llevo.push(bit);
            if let Some(&b) = de_codigo.get(&llevo) && sale.len() < total {
                sale.push(b);
                llevo.clear();
            }
        }
    }
    sale
}

const FIRMA: &[u8] = b"DA1";
fn comprime(datos: &[u8]) -> Vec<u8> {
    [FIRMA, &huff_a_bytes(&lz_a_bytes(datos))].concat()
}
fn descomprime(datos: &[u8]) -> Result<Vec<u8>, String> {
    let resto = datos.strip_prefix(FIRMA).ok_or("no es un archivo de este programa")?;
    Ok(bytes_a_lz(&bytes_a_huff(resto)))
}
// @fin

// @parte etapas
fn etapas(datos: &[u8]) -> String {
    let pon = |que: &str, n: usize| format!("{que} {n} bytes, {}%", 100 * n / datos.len().max(1));
    [
        pon("original", datos.len()),
        pon("solo lz77", lz_a_bytes(datos).len()),
        pon("solo huffman", huff_a_bytes(datos).len()),
        pon("los dos", comprime(datos).len()),
    ].join("\n")
}
// @fin

// @parte azar
fn azar(mut s: i64, n: usize) -> String {
    let mut dado = |tope: i64| {
        s = s * 48271 % 2147483647;
        s % tope
    };
    for vez in 0..n {
        let letras = [1, 2, 4, 256][vez % 4]; // todo igual, casi igual, pocas letras, ruido
        let datos: Vec<u8> = (0..dado(300)).map(|_| dado(letras) as u8).collect();
        if descomprime(&comprime(&datos)).as_ref() != Ok(&datos) {
            return format!("falla en el {vez}: {}", hexadecimal(&datos));
        }
    }
    "bien".to_string()
}
// @fin

// @parte gzip
// Rust no trae gzip: se le pasan los datos al programa gzip. En un proyecto con Cargo se usaría el paquete flate2
fn con_gzip(datos: &[u8]) -> std::io::Result<Vec<u8>> {
    let mut gzip = Command::new("gzip").args(["-9", "-c"]).stdin(Stdio::piped()).stdout(Stdio::piped()).spawn()?;
    let mut entra = gzip.stdin.take().unwrap();
    std::thread::scope(|s| {
        s.spawn(move || entra.write_all(datos)); // en otro hilo: si no, los dos podrían quedarse esperándose
        Ok(gzip.wait_with_output()?.stdout)
    })
}

fn compara_gzip(datos: &[u8]) -> String {
    let t = Instant::now();
    let mio = format!("mio {} bytes en {} ms", comprime(datos).len(), t.elapsed().as_millis());
    let t = Instant::now();
    match con_gzip(datos) {
        Ok(suyo) => format!("{mio}\ngzip {} bytes en {} ms", suyo.len(), t.elapsed().as_millis()),
        Err(_) => format!("{mio}\ngzip no esta instalado"),
    }
}
// @fin

#[derive(Default)]
struct Estado; // aquí no hay nada que recordar de una orden a otra

fn lee(archivo: &str) -> Vec<u8> {
    fs::read(archivo).expect("no se puede leer el archivo")
}
fn escribe(archivo: &str, datos: &[u8]) {
    fs::write(archivo, datos).expect("no se puede escribir el archivo");
}

fn orden_huffman(datos: &[u8]) -> String {
    let (mut filas, mut bits) = (vec![], 0);
    for (b, c) in codigos(&largos(datos)) {
        let veces = datos.iter().filter(|&&x| x == b).count();
        filas.push(format!("{} {veces} {c}", nombre(b)));
        bits += veces * c.len();
    }
    filas.push(format!("{} bits -> {bits}", 8 * datos.len()));
    filas.join("\n")
}

fn en_texto(f: &Ficha) -> String {
    match f {
        Suelto(b) => nombre(*b),
        Copia { distancia, largo } => format!("({distancia},{largo})"),
    }
}

impl Estado {
    fn haz(&mut self, orden: &str, a: &[&str]) -> String {
        let todo = a.join(" ");
        let texto = todo.as_bytes();
        match orden {
            "bytes" => texto.iter().map(|&b| dos(b)).collect::<Vec<_>>().join(" "),
            "huffman" => orden_huffman(texto),
            "lz77" => fichas(texto).iter().map(en_texto).collect::<Vec<_>>().join(" "),
            "comprime" => hexadecimal(&comprime(texto)),
            "descomprime" => descomprime(&desde_hexadecimal(a[0])).map_or_else(|e| e, |x| String::from_utf8_lossy(&x).to_string()),
            "guarda" => {
                let datos = lee(a[0]);
                let sale = comprime(&datos);
                escribe(a[1], &sale);
                format!("{} -> {} bytes", datos.len(), sale.len())
            }
            "abre" => match descomprime(&lee(a[0])) {
                Ok(datos) => {
                    escribe(a[1], &datos);
                    format!("{} bytes", datos.len())
                }
                Err(e) => e,
            },
            "iguales" => if lee(a[0]) == lee(a[1]) { "si" } else { "no" }.to_string(),
            "etapas" => etapas(&lee(a[0])),
            "azar" => azar(num(a[0]), num(a[1])),
            "gzip" => compara_gzip(&lee(a[0])),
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
