// Buscador con autocompletado y corrector: solución.
import { readFileSync } from 'node:fs';

// @parte normaliza
function palabras(texto) {
  return texto.toLowerCase()
    .normalize('NFD').replace(/\p{Mn}/gu, '') // á se separa en a y su tilde, y la tilde se va
    .split(/[^a-z0-9]+/).filter(Boolean);
}
// @fin

// @parte indice
class Indice {
  donde = new Map(); // palabra -> documento -> veces
  documentos = 0;

  agrega(numero, texto) {
    this.documentos++;
    for (const p of palabras(texto)) {
      if (!this.donde.has(p)) this.donde.set(p, new Map());
      const veces = this.donde.get(p);
      veces.set(numero, (veces.get(numero) ?? 0) + 1);
    }
  }

  conTodas(consulta) {
    const listas = palabras(consulta).map((p) => this.donde.get(p) ?? new Map());
    if (!listas.length) return [];
    listas.sort((a, b) => a.size - b.size); // empieza por la palabra más rara
    return [...listas[0].keys()].filter((d) => listas.every((otra) => otra.has(d))).sort((a, b) => a - b);
  }
}
// @fin

// @parte busca
function busca(indice, consulta) {
  const puntos = indice.conTodas(consulta).map((d) => {
    let total = 0;
    for (const p of palabras(consulta)) {
      const donde = indice.donde.get(p), veces = donde.get(d);
      const rareza = Math.log(1 + indice.documentos / donde.size);
      total += (veces / (veces + 1)) * rareza; // repetir ayuda, pero cada vez menos
    }
    return [d, Math.floor(total * 1000 + 0.5)];
  });
  return puntos.sort((a, b) => b[1] - a[1] || a[0] - b[0]);
}
// @fin

// @parte trie
class Nodo {
  hijos = new Map();
  veces = 0; // cuántas veces acaba aquí una palabra
}

class Trie {
  raiz = new Nodo();

  agrega(palabra) {
    let n = this.raiz;
    for (const c of palabra) {
      if (!n.hijos.has(c)) n.hijos.set(c, new Nodo());
      n = n.hijos.get(c);
    }
    n.veces++;
  }

  completa(prefijo, cuantas = 5) {
    let n = this.raiz;
    for (const c of prefijo) n = n?.hijos.get(c);
    if (!n) return [];
    const halladas = [];
    const recorre = (n, palabra) => {
      if (n.veces) halladas.push([n.veces, palabra]);
      for (const [c, hijo] of n.hijos) recorre(hijo, palabra + c);
    };
    recorre(n, prefijo);
    return halladas.sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1)).slice(0, cuantas).map((x) => x[1]);
  }
}
// @fin

// @parte distancia
// La fila de la tabla al añadir la letra c a la otra palabra
function siguienteFila(fila, a, c) {
  const nueva = [fila[0] + 1];
  for (let j = 1; j <= a.length; j++) {
    nueva.push(Math.min(nueva[j - 1] + 1, fila[j] + 1, fila[j - 1] + (a[j - 1] === c ? 0 : 1)));
  }
  return nueva;
}

function distancia(a, b) {
  let fila = Array.from({ length: a.length + 1 }, (_, j) => j);
  for (const c of b) fila = siguienteFila(fila, a, c);
  return fila.at(-1);
}

function corrige(trie, palabra, tope = 2) {
  let lejos = tope + 1, usada = 0, mejor = 'nada';
  const baja = (n, escrita, fila) => {
    const d = fila.at(-1);
    // más cerca, más usada, antes en el alfabeto
    if (n.veces && d <= tope && (d < lejos || (d === lejos && (n.veces > usada || (n.veces === usada && escrita < mejor))))) {
      [lejos, usada, mejor] = [d, n.veces, escrita];
    }
    if (Math.min(...fila) > tope) return; // ya se ha pasado: esta rama no sirve
    for (const [c, hijo] of n.hijos) baja(hijo, escrita + c, siguienteFila(fila, palabra, c));
  };
  baja(trie.raiz, '', Array.from({ length: palabra.length + 1 }, (_, j) => j));
  return mejor;
}
// @fin

// @parte bloom
class Bloom {
  bits;
  cuantos;
  constructor(bits = 1024, cuantos = 3) {
    this.bits = Array(bits).fill(false);
    this.cuantos = cuantos;
  }

  sitios(palabra) {
    let a = 7, b = 11;
    for (let i = 0; i < palabra.length; i++) {
      a = (a * 31 + palabra.charCodeAt(i)) % 1000003;
      b = (b * 131 + palabra.charCodeAt(i)) % 999983;
    }
    return Array.from({ length: this.cuantos }, (_, i) => (a + i * b) % this.bits.length);
  }

  agrega(palabra) { for (const s of this.sitios(palabra)) this.bits[s] = true; }
  quiza(palabra) { return this.sitios(palabra).every((s) => this.bits[s]); }
}
// @fin

// @parte mide
function mide(n) {
  const silabas = 'ca sa pe rro ga to lu na ma re mon te rio so la'.split(' ');
  let s = 2026;
  const silaba = () => silabas[(s = (s * 48271) % 2147483647) % silabas.length];
  const palabra = () => silaba() + silaba() + silaba();
  const textos = Array.from({ length: n }, () => Array.from({ length: 20 }, palabra).join(' '));
  const indice = new Indice(), consulta = 'casape rrogato';
  let t = performance.now();
  textos.forEach((x, i) => indice.agrega(i, x));
  const prepara = performance.now() - t;
  t = performance.now();
  let con = [];
  for (let vez = 0; vez < 100; vez++) con = indice.conTodas(consulta);
  const conIndice = (performance.now() - t) / 100;
  t = performance.now();
  const sin = textos.flatMap((x, i) => (consulta.split(' ').every((p) => x.split(' ').includes(p)) ? [i] : []));
  const sinIndice = performance.now() - t;
  return `${con.length} encontrados, ${con.join() === sin.join() ? 'igual' : 'DISTINTO'} sin indice\n`
    + `preparar ${prepara.toFixed(0)} ms\nbuscar con indice ${(conIndice * 1000).toFixed(0)} us, sin indice ${(sinIndice * 1000).toFixed(0)} us`;
}
// @fin

const indice = new Indice(), trie = new Trie(), bloom = new Bloom();
const ordenes = {
  normaliza: (xs) => palabras(xs.join(' ')).join(' '),
  doc([numero, ...texto]) {
    indice.agrega(Number(numero), texto.join(' '));
    for (const p of palabras(texto.join(' '))) {
      trie.agrega(p);
      bloom.agrega(p);
    }
  },
  con: (xs) => indice.conTodas(xs.join(' ')).join(' ') || 'nada',
  busca: (xs) => busca(indice, xs.join(' ')).map((x) => x.join(' ')).join('\n') || 'nada',
  completa: ([x]) => trie.completa(x).join(' ') || 'nada',
  distancia: ([a, b]) => String(distancia(a, b)),
  corrige: ([x]) => corrige(trie, x),
  quiza: ([x]) => (bloom.quiza(x) ? 'quiza' : 'no'),
  mide: ([n]) => mide(Number(n)),
};
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (!orden) continue;
  const sale = ordenes[orden](args);
  if (sale) console.log(sale);
}
