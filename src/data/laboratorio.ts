// El laboratorio (/laboratorio): algoritmos que avanzan paso a paso, los datos con los que se prueban y la cuenta de lo que hacen. Sin DOM, para poder probarlo.
/** Qué acaba de pasar: las posiciones que tocó y si comparó o cuántos datos escribió */
export interface Paso { toca: number[]; compara: number; escribe: number; /** El tramo donde todavía puede estar (solo al buscar) */ queda?: [number, number] }
type Corre = (a: number[], meta: number) => Generator<Paso, number>;
export interface Algoritmo { nombre: string; url: string; corre: Corre }
export type Familia = 'ordenar' | 'buscar';

const compara = (...toca: number[]): Paso => ({ toca, compara: 1, escribe: 0 });
const escribe = (i: number): Paso => ({ toca: [i], compara: 0, escribe: 1 });
const cambia = (a: number[], i: number, j: number): Paso => { [a[i], a[j]] = [a[j], a[i]]; return { toca: [i, j], compara: 0, escribe: 2 }; };

function* conSalto(a: number[], salto: number): Generator<Paso> {
  for (let i = salto; i < a.length; i++) {
    const x = a[i];
    let j = i;
    while (j >= salto) {
      yield compara(j - salto, j);
      if (a[j - salto] <= x) break;
      a[j] = a[j - salto]; yield escribe(j);
      j -= salto;
    }
    if (j !== i) { a[j] = x; yield escribe(j); }
  }
}
function* mezcla(a: number[], l: number, h: number): Generator<Paso> {
  if (h - l < 2) return;
  const m = (l + h) >> 1;
  yield* mezcla(a, l, m); yield* mezcla(a, m, h);
  const t = a.slice(l, h);
  for (let i = 0, j = m - l, k = l; k < h; k++) {
    if (i < m - l && j < h - l) yield compara(l + i, l + j);
    a[k] = j >= h - l || (i < m - l && t[i] <= t[j]) ? t[i++] : t[j++];
    yield escribe(k);
  }
}
function* baja(a: number[], i: number, n: number): Generator<Paso> {
  for (let h = 2 * i + 1; h < n; h = 2 * i + 1) {
    if (h + 1 < n) { yield compara(h, h + 1); if (a[h + 1] > a[h]) h++; }
    yield compara(i, h);
    if (a[i] >= a[h]) return;
    yield cambia(a, i, h);
    i = h;
  }
}

const O = '/buscar-y-ordenar/ordenamientos-basicos', B = '/buscar-y-ordenar/busqueda';
export const FAMILIAS: Record<Familia, Record<string, Algoritmo>> = {
  ordenar: {
    burbuja: { nombre: 'Burbuja', url: `${O}/burbuja`, *corre(a) {
      for (let fin = a.length - 1, hubo = true; hubo && fin > 0; fin--) {
        hubo = false;
        for (let i = 0; i < fin; i++) { yield compara(i, i + 1); if (a[i] > a[i + 1]) { yield cambia(a, i, i + 1); hubo = true; } }
      }
      return -1;
    } },
    seleccion: { nombre: 'Selección', url: `${O}/seleccion`, *corre(a) {
      for (let i = 0; i < a.length - 1; i++) {
        let m = i;
        for (let j = i + 1; j < a.length; j++) { yield compara(m, j); if (a[j] < a[m]) m = j; }
        if (m !== i) yield cambia(a, i, m);
      }
      return -1;
    } },
    insercion: { nombre: 'Inserción', url: `${O}/insercion`, *corre(a) { yield* conSalto(a, 1); return -1; } },
    shell: { nombre: 'Shell', url: `${O}/shell`, *corre(a) { for (let s = a.length >> 1; s > 0; s >>= 1) yield* conSalto(a, s); return -1; } },
    mezcla: { nombre: 'Mezcla', url: '/buscar-y-ordenar/ordenamiento-por-mezcla/dividir-y-mezclar', *corre(a) { yield* mezcla(a, 0, a.length); return -1; } },
    quicksort: { nombre: 'Quicksort', url: '/buscar-y-ordenar/quicksort/la-idea', *corre(a) {
      const pila: [number, number][] = [[0, a.length - 1]]; // con pila propia: en el peor caso hay miles de tramos dentro de otros
      for (let t = pila.pop(); t; t = pila.pop()) {
        const [l, h] = t;
        if (l >= h) continue;
        let f = l; // el pivote es el último, sin elegirlo con cuidado: así se ve su peor caso
        for (let i = l; i < h; i++) { yield compara(i, h); if (a[i] < a[h]) { if (i !== f) yield cambia(a, i, f); f++; } }
        if (f !== h) yield cambia(a, f, h);
        pila.push([f + 1, h], [l, f - 1]);
      }
      return -1;
    } },
    heapsort: { nombre: 'Heapsort', url: '/arboles/monticulos-y-colas-de-prioridad/heapsort', *corre(a) {
      for (let i = (a.length >> 1) - 1; i >= 0; i--) yield* baja(a, i, a.length);
      for (let fin = a.length - 1; fin > 0; fin--) { yield cambia(a, 0, fin); yield* baja(a, 0, fin); }
      return -1;
    } },
  },
  buscar: {
    lineal: { nombre: 'Lineal', url: `${B}/busqueda-lineal`, *corre(a, meta) {
      for (let i = 0; i < a.length; i++) { yield { ...compara(i), queda: [i, a.length - 1] }; if (a[i] === meta) return i; }
      return -1;
    } },
    binaria: { nombre: 'Binaria', url: `${B}/busqueda-binaria`, *corre(a, meta) {
      for (let l = 0, h = a.length - 1; l <= h;) {
        const m = (l + h) >> 1;
        yield { ...compara(m), queda: [l, h] };
        if (a[m] === meta) return m;
        if (a[m] < meta) l = m + 1; else h = m - 1;
      }
      return -1;
    } },
    ternaria: { nombre: 'Ternaria', url: `${B}/busqueda-ternaria`, *corre(a, meta) {
      for (let l = 0, h = a.length - 1; l <= h;) {
        const t = Math.floor((h - l) / 3), x = l + t, y = h - t;
        yield { ...compara(x), queda: [l, h] };
        if (a[x] === meta) return x;
        if (meta < a[x]) { h = x - 1; continue; }
        yield { ...compara(y), queda: [l, h] };
        if (a[y] === meta) return y;
        if (meta > a[y]) l = y + 1; else { l = x + 1; h = y - 1; }
      }
      return -1;
    } },
  },
};

/** Los casos que se pueden elegir. «mios» son los datos que escribe la persona */
export const CASOS: Record<Familia, [id: string, nombre: string][]> = {
  ordenar: [['azar', 'Desordenados'], ['casi', 'Casi ordenados'], ['reves', 'Al revés'], ['listos', 'Ya ordenados'], ['iguales', 'Muchos iguales'], ['mios', 'Los míos']],
  buscar: [['azar', 'En cualquier sitio'], ['primero', 'Al principio'], ['ultimo', 'Al final'], ['falta', 'No está'], ['mios', 'Los míos']],
};
export interface Datos { lista: number[]; meta: number }
export function genera(familia: Familia, caso: string, n: number, azar: () => number = Math.random): Datos {
  const dado = (tope: number) => Math.floor(azar() * tope);
  if (familia === 'buscar') { // solo pares: un impar seguro que no está
    const lista = Array.from({ length: n }, (_, i) => 2 * (i + 1));
    const i = caso === 'primero' ? 0 : caso === 'ultimo' ? n - 1 : dado(n);
    return { lista, meta: lista[i] + (caso === 'falta' ? 1 : 0) };
  }
  const lista = Array.from({ length: n }, (_, i) => i + 1);
  if (caso === 'azar') for (let i = n - 1; i > 0; i--) { const j = dado(i + 1); [lista[i], lista[j]] = [lista[j], lista[i]]; }
  if (caso === 'casi') for (let k = Math.ceil(n / 12); k > 0; k--) { const i = dado(n - 1); [lista[i], lista[i + 1]] = [lista[i + 1], lista[i]]; }
  if (caso === 'reves') lista.reverse();
  if (caso === 'iguales') lista.forEach((_, i) => { lista[i] = Math.ceil(((dado(4) + 1) * n) / 4); });
  return { lista, meta: 0 };
}
export const TOPE = 60;
/** Lee lo que escribe la persona; si no vale, lanza un error que se le puede enseñar */
export function lee(familia: Familia, texto: string, busco: string): Datos & { aviso: string } {
  const lista = texto.split(/[\s,;]+/).filter(Boolean).map(Number);
  if (lista.length < 2 || lista.length > TOPE) throw new Error(`Escribe de 2 a ${TOPE} números, separados por comas.`);
  if (lista.some((x) => !Number.isInteger(x) || x < 0 || x > 9999)) throw new Error('Usa solo números enteros, de 0 a 9999.');
  if (familia === 'ordenar') return { lista, meta: 0, aviso: '' };
  const meta = Number(busco);
  if (!busco.trim() || !Number.isInteger(meta)) throw new Error('Escribe también el número que buscas.');
  const orden = [...lista].sort((a, b) => a - b);
  return { lista: orden, meta, aviso: orden.some((x, i) => x !== lista[i]) ? 'Ordené tu lista, porque la binaria y la ternaria lo necesitan.' : '' };
}

/** Un algoritmo en marcha, con su copia de los datos. Un paso es comparar una vez o escribir un dato */
export class Carrera {
  readonly algoritmo: Algoritmo; a: number[]; comparaciones = 0; escrituras = 0; acabo = false; donde = -1; toca: number[] = []; queda: [number, number];
  private marcha: Generator<Paso, number>;
  constructor(algoritmo: Algoritmo, datos: Datos) { this.algoritmo = algoritmo; this.a = [...datos.lista]; this.queda = [0, this.a.length - 1]; this.marcha = algoritmo.corre(this.a, datos.meta); }
  get pasos() { return this.comparaciones + this.escrituras; }
  /** Sigue hasta llegar a ese número de pasos o acabar */
  hasta(pasos: number) {
    while (!this.acabo && this.pasos < pasos) {
      const r = this.marcha.next();
      if (r.done) { this.acabo = true; this.donde = r.value; this.toca = []; break; }
      this.comparaciones += r.value.compara; this.escrituras += r.value.escribe; this.toca = r.value.toca;
      if (r.value.queda) this.queda = r.value.queda;
    }
    return this;
  }
}
/** Con cuántos datos se compara en la tabla de abajo */
export const TAMANOS: Record<Familia, number[]> = { ordenar: [10, 100, 1000, 2000], buscar: [10, 1000, 100000, 1000000] };
export const cuenta = (x: number) => x.toLocaleString('es', { useGrouping: true });
/** Quién ganó, en una frase */
export function veredicto(a: Carrera, b: Carrera): string {
  const [m, p] = a.pasos <= b.pasos ? [a, b] : [b, a];
  if (m.algoritmo === p.algoritmo) return 'Has elegido el mismo dos veces. Cambia uno para compararlos.';
  const pasos = (x: number) => `${cuenta(x)} ${x === 1 ? 'paso' : 'pasos'}`;
  if (m.pasos === p.pasos) return `Empate: los dos dan ${pasos(m.pasos)}.`;
  const veces = p.pasos / Math.max(1, m.pasos);
  return `Con estos datos gana ${m.algoritmo.nombre}: ${pasos(m.pasos)} frente a ${cuenta(p.pasos)}${veces >= 1.5 ? `, unas ${veces.toLocaleString('es', { maximumFractionDigits: veces < 10 ? 1 : 0 })} veces menos` : ''}.`;
}
