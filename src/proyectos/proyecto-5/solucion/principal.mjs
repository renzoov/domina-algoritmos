// Compresor de archivos: solución.
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

// @parte bytes
const dos = (b) => b.toString(16).padStart(2, '0');
// Un byte, para leerlo: la letra si se puede ver, y si no, en hexadecimal
const nombre = (b) => (b >= 33 && b <= 126 ? String.fromCharCode(b) : dos(b));
const hexadecimal = (datos) => [...datos].map(dos).join('');
const desdeHexadecimal = (texto) => Uint8Array.from(texto.match(/../g) ?? [], (x) => parseInt(x, 16));
// @fin

// @parte huffman
// De cada byte que aparece, cuántos bits mide su código
function largos(datos) {
  const veces = Array(256).fill(0);
  for (const b of datos) veces[b]++;
  const monton = veces.map((v, b) => ({ v, turno: b, hojas: [b] })).filter((x) => x.v);
  const largo = new Map(monton.map((x) => [x.turno, monton.length === 1 ? 1 : 0]));
  const sacaMenor = () => { // son 256 como mucho: buscar a mano basta
    let m = 0;
    monton.forEach((x, i) => { if (x.v < monton[m].v || (x.v === monton[m].v && x.turno < monton[m].turno)) m = i; });
    return monton.splice(m, 1)[0];
  };
  for (let turno = 256; monton.length > 1; turno++) {
    const a = sacaMenor(), b = sacaMenor(), hojas = [...a.hojas, ...b.hojas];
    for (const h of hojas) largo.set(h, largo.get(h) + 1); // todos bajan un piso
    monton.push({ v: a.v + b.v, turno, hojas });
  }
  return largo;
}

// Los códigos, solo a partir de los largos: por orden, sumando uno
function codigos(largo) {
  const sale = new Map();
  let codigo = 0, antes = 0;
  for (const [b, n] of [...largo].sort((x, y) => x[1] - y[1] || x[0] - y[0])) {
    codigo *= 2 ** (n - antes);
    sale.set(b, codigo.toString(2).padStart(n, '0'));
    codigo++;
    antes = n;
  }
  return sale;
}
// @fin

// @parte lz77
const VENTANA = 4096, MINIMO = 3, MAXIMO = 18, INTENTOS = 64;

// Bytes sueltos y copias [distancia, largo]
function fichas(datos) {
  const vistos = new Map(), sale = []; // vistos: trío de bytes -> posiciones
  const trio = (i) => datos[i] * 65536 + datos[i + 1] * 256 + datos[i + 2];
  for (let i = 0; i < datos.length;) {
    let mejor = 0, distancia = 0;
    const donde = i + 2 < datos.length ? vistos.get(trio(i)) ?? [] : [];
    for (let k = donde.length - 1; k >= Math.max(0, donde.length - INTENTOS) && i - donde[k] <= VENTANA; k--) {
      let n = 0;
      while (n < MAXIMO && i + n < datos.length && datos[donde[k] + n] === datos[i + n]) n++;
      if (n > mejor) [mejor, distancia] = [n, i - donde[k]];
    }
    const avanza = mejor >= MINIMO ? mejor : 1;
    sale.push(mejor >= MINIMO ? [distancia, mejor] : datos[i]);
    for (let k = i; k < Math.min(i + avanza, datos.length - 2); k++) {
      if (!vistos.has(trio(k))) vistos.set(trio(k), []);
      vistos.get(trio(k)).push(k);
    }
    i += avanza;
  }
  return sale;
}

function deshace(fs) {
  const sale = [];
  for (const f of fs) {
    if (typeof f === 'number') sale.push(f);
    else for (let k = 0; k < f[1]; k++) sale.push(sale[sale.length - f[0]]); // byte a byte: la copia puede pisarse a sí misma
  }
  return Uint8Array.from(sale);
}
// @fin

// @parte junta
// Grupos de 8 fichas. Delante, un byte que dice cuáles son copias
function lzABytes(datos) {
  const sale = [], fs = fichas(datos);
  for (let i = 0; i < fs.length; i += 8) {
    const grupo = [];
    let marca = 0;
    fs.slice(i, i + 8).forEach((f, k) => {
      if (typeof f === 'number') return void grupo.push(f);
      marca |= 1 << k;
      const junto = ((f[0] - 1) << 4) | (f[1] - MINIMO); // 12 bits de distancia y 4 de largo
      grupo.push(junto >> 8, junto & 255);
    });
    sale.push(marca, ...grupo);
  }
  return Uint8Array.from(sale);
}

function bytesALz(datos) {
  const fs = [];
  for (let i = 0; i < datos.length;) {
    const marca = datos[i++];
    for (let k = 0; k < 8 && i < datos.length; k++) {
      if ((marca >> k) & 1) {
        const junto = (datos[i] << 8) | datos[i + 1];
        fs.push([(junto >> 4) + 1, (junto & 15) + MINIMO]);
        i += 2;
      } else fs.push(datos[i++]);
    }
  }
  return deshace(fs);
}

// Cuántos bytes son, la tabla de largos y los bits, de ocho en ocho
function huffABytes(datos) {
  const n = datos.length, sale = [n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255];
  if (!n) return Uint8Array.from(sale);
  const largo = largos(datos), codigo = codigos(largo);
  sale.push(largo.size - 1);
  for (const b of [...largo.keys()].sort((a, b) => a - b)) sale.push(b, largo.get(b));
  let bits = '';
  for (const b of datos) {
    bits += codigo.get(b);
    for (; bits.length >= 8; bits = bits.slice(8)) sale.push(parseInt(bits.slice(0, 8), 2));
  }
  if (bits) sale.push(parseInt(bits.padEnd(8, '0'), 2)); // se rellena hasta completar el último byte
  return Uint8Array.from(sale);
}

function bytesAHuff(datos) {
  const total = datos[0] * 2 ** 24 + datos[1] * 65536 + datos[2] * 256 + datos[3];
  if (!total) return new Uint8Array();
  const fin = 5 + 2 * (datos[4] + 1), largo = new Map();
  for (let i = 5; i < fin; i += 2) largo.set(datos[i], datos[i + 1]);
  const deCodigo = new Map([...codigos(largo)].map(([b, c]) => [c, b])), sale = [];
  let llevo = '';
  for (let i = fin; i < datos.length; i++) {
    for (const bit of datos[i].toString(2).padStart(8, '0')) {
      llevo += bit;
      if (deCodigo.has(llevo) && sale.length < total) {
        sale.push(deCodigo.get(llevo));
        llevo = '';
      }
    }
  }
  return Uint8Array.from(sale);
}

const FIRMA = [68, 65, 49]; // DA1
const comprime = (datos) => Uint8Array.from([...FIRMA, ...huffABytes(lzABytes(datos))]);
function descomprime(datos) {
  if (FIRMA.some((b, i) => datos[i] !== b)) throw new Error('no es un archivo de este programa');
  return bytesALz(bytesAHuff(datos.slice(3)));
}
// @fin

// @parte etapas
function etapas(datos) {
  const pon = (que, n) => `${que} ${n} bytes, ${Math.floor((100 * n) / Math.max(1, datos.length))}%`;
  return [pon('original', datos.length), pon('solo lz77', lzABytes(datos).length), pon('solo huffman', huffABytes(datos).length), pon('los dos', comprime(datos).length)].join('\n');
}
// @fin

// @parte azar
function azar(s, n) {
  const dado = (tope) => (s = (s * 48271) % 2147483647) % tope;
  for (let vez = 0; vez < n; vez++) {
    const letras = [1, 2, 4, 256][vez % 4]; // todo igual, casi igual, pocas letras, ruido
    const datos = Uint8Array.from({ length: dado(300) }, () => dado(letras));
    if (hexadecimal(descomprime(comprime(datos))) !== hexadecimal(datos)) return `falla en el ${vez}: ${hexadecimal(datos)}`;
  }
  return 'bien';
}
// @fin

// @parte gzip
function comparaGzip(datos) {
  const mide = (hace) => {
    const t = performance.now(), sale = hace(datos);
    return `${sale.length} bytes en ${(performance.now() - t).toFixed(0)} ms`;
  };
  return `mio ${mide(comprime)}\ngzip ${mide((d) => gzipSync(d))}`;
}
// @fin

const enBytes = (xs) => new TextEncoder().encode(xs.join(' '));
const ordenes = {
  bytes: (xs) => [...enBytes(xs)].map(dos).join(' '),
  huffman(xs) {
    const datos = enBytes(xs), cod = codigos(largos(datos));
    const filas = [...cod].map(([b, c]) => `${nombre(b)} ${datos.filter((x) => x === b).length} ${c}`);
    return [...filas, `${8 * datos.length} bits -> ${datos.reduce((n, b) => n + cod.get(b).length, 0)}`].join('\n');
  },
  lz77: (xs) => fichas(enBytes(xs)).map((f) => (typeof f === 'number' ? nombre(f) : `(${f})`)).join(' '),
  comprime: (xs) => hexadecimal(comprime(enBytes(xs))),
  descomprime: ([x]) => new TextDecoder().decode(descomprime(desdeHexadecimal(x))),
  guarda([archivo, destino]) {
    const datos = readFileSync(archivo), sale = comprime(datos);
    writeFileSync(destino, sale);
    return `${datos.length} -> ${sale.length} bytes`;
  },
  abre([archivo, destino]) {
    try {
      const datos = descomprime(readFileSync(archivo));
      writeFileSync(destino, datos);
      return `${datos.length} bytes`;
    } catch (e) { return e.message; }
  },
  iguales: ([a, b]) => (readFileSync(a).equals(readFileSync(b)) ? 'si' : 'no'),
  etapas: ([a]) => etapas(readFileSync(a)),
  azar: ([s, n]) => azar(Number(s), Number(n)),
  gzip: ([a]) => comparaGzip(readFileSync(a)),
};
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (!orden) continue;
  const sale = ordenes[orden](args);
  if (sale) console.log(sale);
}
