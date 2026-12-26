// Tu propia librería de estructuras: solución.
import { readFileSync } from 'node:fs';

// @parte arreglo
class Arreglo<T> {
  casillas: (T | undefined)[] = Array(4).fill(undefined); // la memoria reservada
  n = 0; // las que se usan

  agrega(x: T) {
    if (this.n === this.casillas.length) {
      const nuevas = Array(2 * this.n).fill(undefined);
      for (let i = 0; i < this.n; i++) nuevas[i] = this.casillas[i];
      this.casillas = nuevas;
    }
    this.casillas[this.n++] = x;
  }

  lee(i: number): T {
    if (i < 0 || i >= this.n) throw new RangeError(String(i));
    return this.casillas[i]!;
  }

  quita(): T {
    const x = this.lee(this.n - 1);
    this.casillas[--this.n] = undefined; // que nadie siga sujetando ese dato
    return x;
  }
}
// @fin

// @parte lista
class Nodo {
  dato: string;
  antes: Nodo = this;
  despues: Nodo = this;
  constructor(dato: string) { this.dato = dato; }
}

class Lista {
  guardia = new Nodo(''); // un nodo sin dato: une el final con el principio

  entre(a: Nodo, dato: string, b: Nodo) {
    const n = new Nodo(dato);
    n.antes = a;
    n.despues = b;
    a.despues = b.antes = n;
  }
  alInicio(dato: string) { this.entre(this.guardia, dato, this.guardia.despues); }
  alFinal(dato: string) { this.entre(this.guardia.antes, dato, this.guardia); }

  quita(dato: string): boolean {
    let n = this.guardia.despues;
    while (n !== this.guardia && n.dato !== dato) n = n.despues;
    if (n === this.guardia) return false;
    n.antes.despues = n.despues;
    n.despues.antes = n.antes;
    return true;
  }

  datos(alReves = false): string[] {
    const sale: string[] = [];
    const sigue = (n: Nodo) => (alReves ? n.antes : n.despues);
    for (let n = sigue(this.guardia); n !== this.guardia; n = sigue(n)) sale.push(n.dato);
    return sale;
  }
}
// @fin

// @parte tabla
class Tabla<V> {
  cubetas: [string, V][][] = Array.from({ length: 8 }, () => []);
  n = 0;

  cubeta(llave: string): [string, V][] {
    let h = 0;
    for (let i = 0; i < llave.length; i++) h = (h * 31 + llave.charCodeAt(i)) % 4294967296;
    return this.cubetas[h % this.cubetas.length];
  }

  pon(llave: string, valor: V): boolean {
    const cubeta = this.cubeta(llave), par = cubeta.find((p) => p[0] === llave);
    if (par) {
      par[1] = valor;
      return false;
    }
    cubeta.push([llave, valor]);
    this.n++;
    if (this.n > 0.75 * this.cubetas.length) this.crece();
    return true;
  }

  crece() {
    const viejas = this.cubetas;
    this.cubetas = Array.from({ length: 2 * viejas.length }, () => []);
    for (const cubeta of viejas) for (const par of cubeta) this.cubeta(par[0]).push(par); // cada llave cambia de sitio
  }

  lee(llave: string): V | undefined { return this.cubeta(llave).find((p) => p[0] === llave)?.[1]; }

  borra(llave: string): boolean {
    const cubeta = this.cubeta(llave), i = cubeta.findIndex((p) => p[0] === llave);
    if (i < 0) return false;
    cubeta[i] = cubeta.at(-1)!; // el último ocupa su lugar
    cubeta.pop();
    this.n--;
    return true;
  }
}
// @fin

// @parte monticulo
class Monticulo {
  xs: number[] = [];

  cambia(i: number, j: number) { [this.xs[i], this.xs[j]] = [this.xs[j], this.xs[i]]; }

  mete(x: number) {
    let i = this.xs.push(x) - 1;
    while (i > 0 && this.xs[i] < this.xs[(i - 1) >> 1]) { // sube mientras gane a su padre
      this.cambia(i, (i - 1) >> 1);
      i = (i - 1) >> 1;
    }
  }

  saca(): number {
    const xs = this.xs, menor = xs[0], ultimo = xs.pop()!;
    if (!xs.length) return menor;
    xs[0] = ultimo;
    for (let i = 0, m = 0; ; i = m) { // baja por el hijo menor
      for (const h of [2 * i + 1, 2 * i + 2]) if (h < xs.length && xs[h] < xs[m]) m = h;
      if (m === i) return menor;
      this.cambia(i, m);
    }
  }
}
// @fin

// @parte arbol
interface Hoja { x: number; izq?: Hoja; der?: Hoja; alto: number }
const alto = (n?: Hoja) => n?.alto ?? 0;

function mideAlto(n: Hoja): Hoja {
  n.alto = 1 + Math.max(alto(n.izq), alto(n.der));
  return n;
}
function giraDerecha(n: Hoja): Hoja {
  const s = n.izq!;
  n.izq = s.der;
  s.der = mideAlto(n);
  return mideAlto(s);
}
function giraIzquierda(n: Hoja): Hoja {
  const s = n.der!;
  n.der = s.izq;
  s.izq = mideAlto(n);
  return mideAlto(s);
}

function mete(n: Hoja | undefined, x: number): Hoja {
  if (!n) return { x, alto: 1 };
  if (x < n.x) n.izq = mete(n.izq, x);
  else if (x > n.x) n.der = mete(n.der, x);
  mideAlto(n);
  if (alto(n.izq) - alto(n.der) > 1) {
    if (alto(n.izq!.der) > alto(n.izq!.izq)) n.izq = giraIzquierda(n.izq!); // en zigzag: primero se endereza
    return giraDerecha(n);
  }
  if (alto(n.der) - alto(n.izq) > 1) {
    if (alto(n.der!.izq) > alto(n.der!.der)) n.der = giraDerecha(n.der!);
    return giraIzquierda(n);
  }
  return n;
}

function esta(n: Hoja | undefined, x: number): boolean {
  while (n && n.x !== x) n = x < n.x ? n.izq : n.der;
  return !!n;
}
const enOrden = (n?: Hoja): number[] => (n ? [...enOrden(n.izq), n.x, ...enOrden(n.der)] : []);
// @fin

// @parte azar
function azar(s: number, n: number): string {
  const tabla = new Tabla<string>(), monticulo = new Monticulo();
  const suya = new Map<string, string>(), conjunto = new Set<number>();
  const suyo: number[] = [];
  let raiz: Hoja | undefined;
  for (let paso = 0; paso < n; paso++) {
    s = (s * 48271) % 2147483647;
    const que = s % 5, x = Math.floor(s / 5) % 100, k = String(x); // pocas llaves: se repiten y se borran
    if (que < 2) {
      tabla.pon(k, String(paso));
      suya.set(k, String(paso));
      raiz = mete(raiz, x);
      conjunto.add(x);
    } else if (que === 2) {
      if (tabla.borra(k) !== suya.delete(k)) return `la tabla falla al borrar en el paso ${paso}`;
    } else if (que === 3 || !suyo.length) {
      monticulo.mete(x);
      suyo.push(x);
    } else {
      const menor = suyo.reduce((a, b) => Math.min(a, b)); // sin montículo en el lenguaje: a mano
      if (monticulo.saca() !== menor) return `el monticulo falla en el paso ${paso}`;
      suyo.splice(suyo.indexOf(menor), 1);
    }
    if (tabla.lee(k) !== suya.get(k) || tabla.n !== suya.size) return `la tabla falla en el paso ${paso}`;
    if (esta(raiz, x) !== conjunto.has(x)) return `el arbol falla en el paso ${paso}`;
  }
  return enOrden(raiz).join() === [...conjunto].sort((a, b) => a - b).join() ? 'bien' : 'el arbol no esta en orden';
}
// @fin

// @parte mide
function cronometra(hace: () => void): number {
  let mejor = Infinity;
  for (let vez = 0; vez < 3; vez++) { // el mejor de tres: menos ruido
    const t = performance.now();
    hace();
    mejor = Math.min(mejor, performance.now() - t);
  }
  return Math.round(mejor);
}

function mide(n: number): string {
  const mia = cronometra(() => { const t = new Tabla<number>(); for (let i = 0; i < n; i++) t.pon(String(i), i); });
  const suya = cronometra(() => { const t = new Map<string, number>(); for (let i = 0; i < n; i++) t.set(String(i), i); });
  const datos = Array.from({ length: n }, (_, i) => (i * 48271) % 65537);
  const mio = cronometra(() => { const m = new Monticulo(); datos.forEach((x) => m.mete(x)); while (m.xs.length) m.saca(); });
  const suyo = cronometra(() => datos.toSorted((a, b) => a - b)); // el lenguaje no trae montículo: se compara con ordenar
  return `tabla: la mia ${mia} ms, la del lenguaje ${suya} ms\nmonticulo: el mio ${mio} ms, ordenar con el lenguaje ${suyo} ms`;
}
// @fin

const arreglo = new Arreglo<string>(), lista = new Lista(), tabla = new Tabla<string>(), monticulo = new Monticulo();
let arbol: Hoja | undefined;
const si = (x: boolean) => (x ? 'si' : 'no');

const ordenes: Record<string, (args: string[]) => string | void> = {
  arreglo([que, ...xs]) {
    if (que === 'agrega') {
      xs.forEach((x) => arreglo.agrega(x));
      return `tamano ${arreglo.n} capacidad ${arreglo.casillas.length}`;
    }
    if (que === 'muestra') return arreglo.casillas.slice(0, arreglo.n).join(' ') || 'vacio';
    try { return que === 'lee' ? arreglo.lee(Number(xs[0])) : arreglo.quita(); } catch { return que === 'lee' ? 'fuera' : 'vacio'; }
  },
  lista([que, x]) {
    if (que === 'inicio') return lista.alInicio(x);
    if (que === 'final') return lista.alFinal(x);
    return que === 'quita' ? si(lista.quita(x)) : lista.datos(que === 'reves').join(' ') || 'vacia';
  },
  tabla([que, llave, valor]) {
    if (que === 'pon') return tabla.pon(llave, valor) ? 'nueva' : 'cambiada';
    if (que === 'lee') return tabla.lee(llave) ?? 'no esta';
    return que === 'borra' ? si(tabla.borra(llave)) : `${tabla.n} de ${tabla.cubetas.length}`;
  },
  monticulo([que, ...xs]) {
    if (que === 'mete') return xs.forEach((x) => monticulo.mete(Number(x)));
    if (!monticulo.xs.length) return 'vacio';
    return que === 'muestra' ? monticulo.xs.join(' ') : String(que === 'mira' ? monticulo.xs[0] : monticulo.saca());
  },
  arbol([que, ...xs]) {
    if (que === 'mete') return xs.forEach((x) => { arbol = mete(arbol, Number(x)); });
    if (que === 'esta') return si(esta(arbol, Number(xs[0])));
    return que === 'altura' ? String(alto(arbol)) : enOrden(arbol).join(' ');
  },
  azar: ([s, n]) => azar(Number(s), Number(n)),
  mide: ([n]) => mide(Number(n)),
};
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (!orden) continue;
  const sale = ordenes[orden](args);
  if (sale) console.log(sale);
}
