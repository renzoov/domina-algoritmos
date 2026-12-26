// Visualizador de ordenamientos: solución.
import { readFileSync } from 'node:fs';

// @parte dibuja
function dibuja(xs: number[]): string {
  const ancho = Math.max(...xs.map((x) => String(x).length)), filas: string[] = [];
  for (let alto = Math.max(...xs); alto > 0; alto--) { // de arriba abajo
    filas.push(xs.map((x) => (x >= alto ? '#' : ' ').padStart(ancho)).join(' '));
  }
  filas.push(xs.map((x) => String(x).padStart(ancho)).join(' '));
  return filas.map((f) => f.trimEnd()).join('\n');
}
// @fin

// @parte registro
// Un arreglo que apunta todo lo que le hacen
class Registro {
  xs: number[];
  pasos: string[] = [];
  comparaciones = 0;
  cambios = 0;
  constructor(xs: number[]) { this.xs = [...xs]; }

  menor(i: number, j: number): boolean {
    this.comparaciones++;
    this.pasos.push(`compara ${i} ${j}`);
    return this.xs[i] < this.xs[j];
  }

  cambia(i: number, j: number) {
    this.cambios++;
    this.pasos.push(`cambia ${i} ${j}`);
    [this.xs[i], this.xs[j]] = [this.xs[j], this.xs[i]];
  }

  pon(i: number, x: number) {
    this.cambios++;
    this.pasos.push(`pon ${i} ${x}`);
    this.xs[i] = x;
  }

  totales(): string { return `comparaciones ${this.comparaciones} cambios ${this.cambios}`; }
}
// @fin

// @parte sencillos
function burbuja(r: Registro) {
  for (let fin = r.xs.length - 1; fin > 0; fin--) {
    let hubo = false;
    for (let i = 0; i < fin; i++) {
      if (r.menor(i + 1, i)) {
        r.cambia(i, i + 1);
        hubo = true;
      }
    }
    if (!hubo) return; // una pasada sin cambios: ya está
  }
}

function seleccion(r: Registro) {
  for (let i = 0; i < r.xs.length - 1; i++) {
    let m = i;
    for (let j = i + 1; j < r.xs.length; j++) if (r.menor(j, m)) m = j;
    if (m !== i) r.cambia(i, m);
  }
}

function insercion(r: Registro, salto = 1) {
  for (let i = salto; i < r.xs.length; i++) {
    for (let j = i; j >= salto && r.menor(j, j - salto); j -= salto) r.cambia(j - salto, j);
  }
}

function shell(r: Registro) {
  for (let salto = r.xs.length >> 1; salto > 0; salto >>= 1) insercion(r, salto);
}
// @fin

// @parte rapidos
function mezcla(r: Registro, a = 0, b = r.xs.length) {
  if (b - a < 2) return;
  const m = (a + b) >> 1;
  mezcla(r, a, m);
  mezcla(r, m, b);
  const sale: number[] = [];
  let i = a, j = m;
  while (i < m && j < b) sale.push(r.menor(j, i) ? r.xs[j++] : r.xs[i++]); // si empatan, el de la izquierda: estable
  sale.push(...r.xs.slice(i, m), ...r.xs.slice(j, b));
  sale.forEach((x, k) => r.pon(a + k, x));
}

function rapido(r: Registro, a = 0, b = r.xs.length - 1) {
  if (a >= b) return;
  r.cambia((a + b) >> 1, b); // el pivote, al final
  let frontera = a;
  for (let i = a; i < b; i++) {
    if (r.menor(i, b)) {
      if (i !== frontera) r.cambia(i, frontera);
      frontera++;
    }
  }
  r.cambia(frontera, b);
  rapido(r, a, frontera - 1);
  rapido(r, frontera + 1, b);
}

function baja(r: Registro, i: number, n: number) {
  while (2 * i + 1 < n) {
    let h = 2 * i + 1;
    if (h + 1 < n && r.menor(h, h + 1)) h++; // el hijo mayor
    if (!r.menor(i, h)) return;
    r.cambia(i, h);
    i = h;
  }
}

function monticulo(r: Registro) {
  const n = r.xs.length;
  for (let i = (n >> 1) - 1; i >= 0; i--) baja(r, i, n);
  for (let fin = n - 1; fin > 0; fin--) {
    r.cambia(0, fin);
    baja(r, 0, fin);
  }
}
// @fin

const SIETE: Record<string, (r: Registro) => void> = {
  burbuja, seleccion, insercion: (r) => insercion(r), shell, mezcla: (r) => mezcla(r), rapido: (r) => rapido(r), monticulo,
};

// @parte ordena
function ordena(nombre: string, xs: number[]): Registro {
  const r = new Registro(xs);
  SIETE[nombre](r);
  return r;
}

function ordenOrdena([nombre, ...xs]: string[]): string {
  const r = ordena(nombre, xs.map(Number));
  return [`datos ${xs.join(' ')}`, ...r.pasos, `final ${r.xs.join(' ')}`, r.totales()].join('\n');
}
// @fin

// @parte datos
function datos(tipo: string, s: number, n: number): number[] {
  const azar = (tope: number) => (s = (s * 48271) % 2147483647) % tope;
  if (tipo === 'azar') return Array.from({ length: n }, () => azar(n) + 1);
  if (tipo === 'iguales') return Array.from({ length: n }, () => azar(3) + 1);
  const xs = Array.from({ length: n }, (_, i) => i + 1);
  if (tipo === 'reves') return xs.reverse();
  for (let vez = 0; vez <= Math.floor(n / 20); vez++) { // casi ordenados: unos pocos vecinos cambiados
    const i = azar(n - 1);
    [xs[i], xs[i + 1]] = [xs[i + 1], xs[i]];
  }
  return xs;
}

function compara(tipo: string, s: number, n: number): string {
  const xs = datos(tipo, s, n);
  return Object.keys(SIETE).map((nombre) => `${nombre} ${ordena(nombre, xs).totales()}`).join('\n');
}
// @fin

const ordenes: Record<string, (args: string[]) => string> = {
  dibuja: (xs) => dibuja(xs.map(Number)),
  ordena: ordenOrdena,
  cuenta: ([nombre, ...xs]) => ordena(nombre, xs.map(Number)).totales(),
  datos: ([tipo, s, n]) => datos(tipo, Number(s), Number(n)).join(' '),
  compara: ([tipo, s, n]) => compara(tipo, Number(s), Number(n)),
};
for (const linea of readFileSync(0, 'utf8').split(/\r?\n/)) {
  const [orden, ...args] = linea.trim().split(/\s+/);
  if (!orden) continue;
  const sale = ordenes[orden](args);
  if (sale) console.log(sale);
}
