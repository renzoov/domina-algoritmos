// Gráficos de las secciones 19 a 23: ordenar. Cada dibujo sale de ejecutar el algoritmo de verdad.
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import { cubetas } from './tablas.ts';
import { nodos } from './enlazadas.ts';
import type { Dibujo } from './lineales.ts';

export type Estado = '' | 'actual' | 'encontrado' | 'otro' | 'pivote' | 'menor' | 'fuera';
const FONDO: Record<Estado, string> = { '': VIOLETA, actual: LIMA, encontrado: '#00e676', otro: '#ff7cc4', pivote: AMARILLO, menor: CELESTE, fuera: '#3a3150' };
const TINTA = (e: Estado) => (e === '' || e === 'fuera' ? '#fff' : '#0b0712');
const letra = (t: number) => `font-family="var(--mono)" font-weight="700" font-size="${t}" text-anchor="middle"`;
const operacion = (t: string) => `<p class="operacion">${t}</p>`;
const num = (t: string) => t.match(/\d+/g)!.map(Number);

/** Barras verticales con su número y una marca debajo */
export function barras(xs: number[], e: (i: number) => Estado = () => '', marca: (i: number) => string = () => ''): string {
  const n = xs.length, max = Math.max(...xs), a = Math.min(46, 420 / n - 6), x0 = 215 - (n * (a + 6) - 6) / 2;
  return svg('0 0 430 176', xs.map((v, i) => { const h = 18 + (v / max) * 112, x = x0 + i * (a + 6), s = e(i); return `<rect x="${x}" y="${150 - h}" width="${a}" height="${h}" fill="${FONDO[s]}"/><text x="${x + a / 2}" y="${166 - h}" fill="${TINTA(s)}" ${letra(14)}>${v}</text><text x="${x + a / 2}" y="169" fill="${AMARILLO}" ${letra(12)}>${marca(i)}</text>`; }).join(''));
}
type Celda = { v: number | string; e?: Estado };
/** Filas de grupos de casillas, una debajo de otra; nota: texto a la derecha */
export function filas(fs: { g: Celda[][]; nota?: string }[], ancho = 44): string {
  const hayNota = fs.some((f) => f.nota), W = hayNota ? 372 : 430, H = 38;
  return svg(`0 0 430 ${fs.length * H + 4}`, fs.map((f, y) => {
    const n = f.g.reduce((s, g) => s + g.length, 0), a = Math.min(ancho, (W - 10 * (f.g.length - 1)) / Math.max(n, 1)); let x = (W - n * a - 10 * (f.g.length - 1)) / 2;
    return f.g.map((g) => { const t = g.map((c) => { const e = c.e ?? '', r = `<rect x="${x + 1}" y="${y * H + 2}" width="${a - 2}" height="29" fill="${e === '' ? '#1f1433' : FONDO[e]}" stroke="${VIOLETA}" stroke-width="1.5"/><text x="${x + a / 2}" y="${y * H + 17}" fill="${TINTA(e)}" ${letra(a < 30 ? 12 : 14)}>${c.v}</text>`; x += a; return r; }).join(''); x += 10; return t; }).join('') + (f.nota ? `<text x="428" y="${y * H + 17}" fill="${AMARILLO}" font-family="var(--mono)" font-size="13" style="text-anchor:end">${f.nota}</text>` : '');
  }).join(''));
}
const cel = (xs: (number | string)[], e: Estado | ((i: number) => Estado) = ''): Celda[] => xs.map((v, i) => ({ v, e: typeof e === 'function' ? e(i) : e }));
export interface Orden { laminas: Lamina[]; sale: number[] }

/* 19.1 */
export function burbuja(xs0: number[]): Orden {
  const xs = [...xs0], n = xs.length, l: Lamina[] = []; let fijo = n;
  const foto = (frase: string, a = -9, e: Estado = 'actual') => l.push({ html: barras(xs, (i) => (i >= fijo ? 'encontrado' : i === a || i === a + 1 ? e : '')), frase });
  foto('Se comparan vecinos, de izquierda a derecha.');
  while (fijo > 1) {
    let cambios = 0;
    for (let i = 0; i + 1 < fijo; i++) { const [a, b] = [xs[i], xs[i + 1]]; if (a > b) { [xs[i], xs[i + 1]] = [b, a]; cambios++; foto(`${a} es mayor que ${b}: se intercambian.`, i, 'otro'); } else foto(`${a} y ${b} ya están en orden.`, i); }
    fijo--;
    if (!cambios) { fijo = 0; foto('Una pasada entera sin intercambios: está ordenada.'); return { laminas: l, sale: xs }; }
    foto(`Fin de la pasada. El ${xs[fijo]} ya está en su sitio.`);
  }
  fijo = 0; foto('Solo quedaba uno: está ordenada.');
  return { laminas: l, sale: xs };
}
/* 19.2 */
export function seleccion(xs0: number[]): Orden {
  const xs = [...xs0], n = xs.length, l: Lamina[] = [{ html: barras(xs), frase: 'Buscaremos el menor, después el menor de los que quedan, y así.' }];
  for (let i = 0; i < n - 1; i++) {
    let m = i; for (let j = i + 1; j < n; j++) if (xs[j] < xs[m]) m = j;
    l.push({ html: barras(xs, (k) => (k < i ? 'encontrado' : k === m ? 'actual' : ''), (k) => (k === i ? 'i' : '')), frase: `De los ${n - i} que faltan, el menor es el ${xs[m]}. Costó ${n - 1 - i} ${n - 1 - i === 1 ? 'comparación' : 'comparaciones'}.` });
    const [a, b] = [xs[i], xs[m]]; [xs[i], xs[m]] = [b, a];
    l.push({ html: barras(xs, (k) => (k <= i ? 'encontrado' : k === m ? 'otro' : '')), frase: m === i ? `El ${b} ya estaba en la posición ${i}.` : `Se intercambia con el ${a}: el ${b} queda fijo en la posición ${i}.` });
  }
  l.push({ html: barras(xs, () => 'encontrado'), frase: 'El último ya está en su sitio: no queda otro.' });
  return { laminas: l, sale: xs };
}
/* 19.3 */
export function insercion(xs0: number[]): Orden & { mueve: number } {
  const xs = [...xs0], n = xs.length, l: Lamina[] = [{ html: barras(xs, (i) => (i ? '' : 'encontrado')), frase: 'El primero, solo, ya es una parte ordenada.' }]; let mueve = 0;
  for (let i = 1; i < n; i++) {
    const v = xs[i]; let j = i;
    l.push({ html: barras(xs, (k) => (k === i ? 'actual' : k < i ? 'encontrado' : '')), frase: `Toma el ${v}. ¿Dónde va entre los de su izquierda?` });
    while (j > 0 && xs[j - 1] > v) { xs[j] = xs[j - 1]; xs[j - 1] = v; j--; mueve++; l.push({ html: barras(xs, (k) => (k === j ? 'actual' : k === j + 1 ? 'otro' : k <= i ? 'encontrado' : '')), frase: `${xs[j + 1]} es mayor que ${v}: se corre un puesto.` }); }
    l.push({ html: barras(xs, (k) => (k === j ? 'actual' : k <= i ? 'encontrado' : '')), frase: j === 0 ? `No queda nadie a la izquierda: el ${v} va primero.` : `${xs[j - 1]} no es mayor que ${v}: aquí se queda.` });
  }
  l.push({ html: barras(xs, () => 'encontrado'), frase: `Ordenada, con ${mueve} ${mueve === 1 ? 'movimiento' : 'movimientos'}.` });
  return { laminas: l, sale: xs, mueve };
}
/* 19.4 */
export function shell(xs0: number[]): Orden & { mueve: number } {
  const xs = [...xs0], n = xs.length, l: Lamina[] = [{ html: barras(xs), frase: 'Los pequeños están lejos de su sitio. Vamos a dar saltos largos primero.' }]; let mueve = 0;
  for (let s = Math.floor(n / 2); s > 0; s = Math.floor(s / 2)) {
    l.push({ html: operacion(`salto ${s}`) + barras(xs, (i) => (i % s === 0 ? 'menor' : '')), frase: s === 1 ? 'Salto 1: es la inserción normal, pero casi todo está ya en su sitio.' : `Salto ${s}: cada dato se compara con el que está ${s} puestos antes.` });
    for (let i = s; i < n; i++) { const v = xs[i]; let j = i; while (j >= s && xs[j - s] > v) { xs[j] = xs[j - s]; j -= s; mueve++; } xs[j] = v; if (j !== i) l.push({ html: operacion(`salto ${s}`) + barras(xs, (k) => (k === j ? 'actual' : k > j && k <= i && (k - j) % s === 0 ? 'otro' : '')), frase: `El ${v} salta de la posición ${i} a la ${j}.` }); }
  }
  l.push({ html: barras(xs, () => 'encontrado'), frase: `Ordenada, con ${mueve} movimientos.` });
  return { laminas: l, sale: xs, mueve };
}
/* 19.5 · Pasos contados de verdad */
export function pasos(cual: string, xs0: number[]): number {
  const xs = [...xs0], n = xs.length; let p = 0;
  if (cual === 'Burbuja') for (let f = n; f > 1; f--) { let c = 0; for (let i = 0; i + 1 < f; i++) { p++; if (xs[i] > xs[i + 1]) { [xs[i], xs[i + 1]] = [xs[i + 1], xs[i]]; c++; p++; } } if (!c) break; }
  else if (cual === 'Selección') for (let i = 0; i < n - 1; i++) { let m = i; for (let j = i + 1; j < n; j++) { p++; if (xs[j] < xs[m]) m = j; } if (m !== i) { [xs[i], xs[m]] = [xs[m], xs[i]]; p++; } }
  else for (let s = cual === 'Shell' ? Math.floor(n / 2) : 1; s > 0; s = Math.floor(s / 2)) for (let i = s; i < n; i++) { const v = xs[i]; let j = i; while (j >= s) { p++; if (xs[j - s] <= v) break; xs[j] = xs[j - s]; p++; j -= s; } xs[j] = v; }
  return p;
}
export const azar = (n: number) => { let s = 7; const xs = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = s % (i + 1); [xs[i], xs[j]] = [xs[j], xs[i]]; } return xs; };
const mil = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const horizontales = (xs: [string, number][]) => { const max = Math.max(...xs.map((x) => x[1]), 1); return `<div class="barras">${xs.map(([t, v]) => `<div><b>${t}</b><span style="display:flex;gap:8px;align-items:center"><i style="width:${Math.max(1, (v / max) * 72)}%"></i>${mil(v)}</span></div>`).join('')}</div>`; };
export function lista(o: string, n: number): number[] { if (o === 'Al revés') return Array.from({ length: n }, (_, i) => n - i); if (o === 'Al azar') return azar(n); const xs = Array.from({ length: n }, (_, i) => i + 1); for (let i = 4; i + 1 < n; i += 10) [xs[i], xs[i + 1]] = [xs[i + 1], xs[i]]; return xs; }
const cuatro = (o: string): Lamina[] => [10, 20, 50, 100].map((n) => { const r = ['Burbuja', 'Selección', 'Inserción', 'Shell'].map((c): [string, number] => [c, pasos(c, lista(o, n))]), g = r.reduce((a, b) => (b[1] < a[1] ? b : a)); return { html: operacion(`${n} datos`) + horizontales(r), frase: `Comparaciones más movimientos. Con ${n} datos, gana ${g[0]}.` }; });

/* 20.1 y 20.4 */
export function mezcla(xs: number[]): Orden {
  const l: Lamina[] = [], fs: { g: Celda[][] }[] = [{ g: [cel(xs)] }]; let gs = [xs];
  const foto = (frase: string) => l.push({ html: filas(fs), frase });
  foto('Una lista de ' + xs.length + '. Ordenarla entera parece mucho.');
  const pila = [gs];
  while (gs.some((g) => g.length > 1)) { gs = gs.flatMap((g) => (g.length > 1 ? [g.slice(0, g.length >> 1), g.slice(g.length >> 1)] : [g])); pila.push(gs); fs.push({ g: gs.map((g) => cel(g, g.length === 1 ? 'menor' : '')) }); foto(gs.every((g) => g.length === 1) ? 'Con uno solo no hay nada que ordenar.' : 'Se parte cada trozo por la mitad.'); }
  let ord = gs;
  for (let k = pila.length - 2; k >= 0; k--) { let i = 0; ord = pila[k].map((g) => { let t: number[] = []; while (t.length < g.length) t = mezclaDos(t, ord[i++]); return t; }); fs.push({ g: ord.map((g) => cel(g, 'encontrado')) }); foto(k ? 'Se mezclan de dos en dos: cada trozo queda en orden.' : 'La última mezcla une las dos mitades.'); }
  return { laminas: l, sale: ord[0] };
}
export function mezclaDos(a: number[], b: number[]): number[] { const r: number[] = []; let i = 0, j = 0; while (i < a.length || j < b.length) r.push(j >= b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++]); return r; }
/* 20.2 y 20.5 */
export function mezclarDos(a: number[], b: number[], contar = false): Orden & { cuenta: number } {
  let i = 0, j = 0, cuenta = 0; const r: number[] = [], l: Lamina[] = [];
  const foto = (frase: string, fin = false) => l.push({ html: (contar ? operacion(`inversiones: ${cuenta}`) : '') + filas([{ g: [cel(a, (k) => (k < i ? 'fuera' : k === i ? 'actual' : ''))], nota: 'A' }, { g: [cel(b, (k) => (k < j ? 'fuera' : k === j ? 'actual' : ''))], nota: 'B' }, { g: [cel([...r, ...Array(a.length + b.length - r.length).fill('·')], (k) => (k < r.length ? (k === r.length - 1 && !fin ? 'otro' : 'encontrado') : ''))], nota: 'sale' }], 40), frase });
  foto('Las dos están en orden. El menor de todos es uno de los dos primeros.');
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) { const [x, y] = [a[i++], b[j]]; r.push(x); foto(`${x} no es mayor que ${y}: sale el ${x}, de A.`); }
    else { const [x, y] = [a[i], b[j++]], q = a.length - i; r.push(y); cuenta += q; foto(contar ? `Sale el ${y}, de B. Adelanta a los ${q} que quedan en A: + ${q}.` : `${y} es menor que ${x}: sale el ${y}, de B.`); }
  }
  const resto = a.length - i ? 'A' : 'B'; r.push(...a.slice(i), ...b.slice(j)); i = a.length; j = b.length; foto(`Solo queda ${resto}: se copia tal cual, porque ya está en orden.${contar ? ` En total, ${cuenta} inversiones entre A y B.` : ''}`, true);
  return { laminas: l, sale: r, cuenta };
}
/* 20.3 */
function niveles(o: string): Lamina[] {
  const n = num(o)[0], l: Lamina[] = [], fs: { g: Celda[][]; nota: string }[] = []; let t = n / 2, k = 0;
  l.push({ html: filas([{ g: [cel(Array(n).fill('·'))], nota: `${n}` }]), frase: `${n} datos. ¿Cuántas veces se puede partir por la mitad?` });
  for (; t >= 1; t /= 2) { k++; fs.unshift({ g: Array.from({ length: n / (2 * t) }, () => cel(Array(2 * t).fill('·'), 'encontrado')), nota: `${n}` }); l.push({ html: filas([...fs].reverse()), frase: `Nivel ${k}: ${n / (2 * t)} ${2 * t === n ? 'mezcla' : 'mezclas'} de ${2 * t} datos. En total, ${n}.` }); }
  l.push({ html: operacion(`${k} × ${n} = ${k * n}`) + filas([...fs].reverse()), frase: `${k} niveles, y en cada uno se colocan los ${n} datos: ${k * n} pasos.` });
  return l;
}
/* 20.4 */
export function abajoArriba(xs0: number[]): Orden {
  let xs = [...xs0]; const n = xs.length, fs: { g: Celda[][]; nota: string }[] = [{ g: xs.map((x) => cel([x])), nota: '1' }], l: Lamina[] = [{ html: filas(fs), frase: 'Cada dato, solo, es un trozo ordenado de tamaño 1. No hace falta partir nada.' }];
  for (let t = 1; t < n; t *= 2) { const g: number[][] = []; for (let i = 0; i < n; i += 2 * t) g.push(mezclaDos(xs.slice(i, i + t), xs.slice(i + t, i + 2 * t))); xs = g.flat(); fs.push({ g: g.map((q) => cel(q, 'encontrado')), nota: `${Math.min(2 * t, n)}` }); const solo = n % (2 * t); l.push({ html: filas(fs), frase: `Se mezclan parejas de tamaño ${t}.${2 * t < n && solo && solo <= t ? ` Al último trozo no le toca pareja: pasa igual.` : ''}` }); }
  l.push({ html: filas(fs), frase: `Ordenada en ${fs.length - 1} pasadas, sin recursión.` });
  return { laminas: l, sale: xs };
}
/* 20.6 */
function enlazada(): Lamina[] {
  const f = (vs: number[], y: number, x0: number, marca = '') => vs.map((v, i) => ({ v, x: x0 + i * 72, y, marca: i ? '' : marca })), s = (n: number, d = 0): [number, number][] => Array.from({ length: n - 1 }, (_, i) => [d + i, d + i + 1]);
  return [
    { html: nodos(f([4, 1, 3, 2], 62, 35, 'inicio'), s(4)), frase: 'Una lista enlazada desordenada. No se puede saltar al medio.' },
    { html: nodos([{ v: 4 }, { v: 1, e: 'actual', marca: 'lento' }, { v: 3 }, { v: 2, marca: 'rápido' }], s(4)), frase: 'El lento y el rápido encuentran el final de la primera mitad.' },
    { html: nodos([...f([4, 1], 40, 35, 'A'), ...f([3, 2], 40, 215, 'B')], [[0, 1], [2, 3]]), frase: 'Se corta la flecha del 1. Ahora hay dos listas, A y B.' },
    { html: nodos([...f([1, 4], 40, 35, 'A'), ...f([2, 3], 40, 215, 'B')].map((x) => ({ ...x, e: 'encontrado' as const })), [[0, 1], [2, 3]]), frase: 'Cada mitad se ordena igual, con recursión.' },
    { html: nodos([{ v: 1, e: 'encontrado', x: 35, y: 40 }, { v: 4, x: 285, y: 40 }, { v: 2, x: 118, y: 110 }, { v: 3, x: 201, y: 110 }], [[0, 2, 'nueva'], [2, 3], [3, 1, 'nueva']], 160), frase: 'Mezclar es cambiar flechas: 1 → 2 → 3 → 4. No se copia ningún dato ni hace falta otro arreglo.' },
  ];
}

/* 21.1 y 21.4 · Niveles de quicksort */
export function nivelesQuick(xs: number[], pivote: (g: number[]) => number): Orden & { niveles: number } {
  type G = { v: number[]; fijo?: boolean }; let gs: G[] = [{ v: xs }]; const fs: { g: Celda[][] }[] = [{ g: [cel(xs)] }], l: Lamina[] = [{ html: filas(fs), frase: 'La lista completa.' }]; let k = 0;
  while (gs.some((g) => !g.fijo)) {
    const ps: number[] = []; gs = gs.flatMap((g): G[] => { if (g.fijo) return [g]; if (g.v.length === 1) return [{ ...g, fijo: true }]; const p = g.v[pivote(g.v)]; ps.push(p); return [{ v: g.v.filter((x) => x < p) }, { v: [p], fijo: true }, { v: g.v.filter((x) => x > p) }].filter((x) => x.v.length); });
    if (!ps.length) break; k++;
    fs.push({ g: gs.map((g) => cel(g.v, g.fijo ? 'encontrado' : '')) }); l.push({ html: filas(fs), frase: ps.length === 1 ? `Pivote ${ps[0]}: los menores a su izquierda, los mayores a su derecha. El ${ps[0]} ya está en su sitio.` : `Pivotes ${ps.join(' y ')}: lo mismo en cada trozo.` });
  }
  const sale = gs.flatMap((g) => g.v); fs.push({ g: [cel(sale, 'encontrado')] }); l.push({ html: filas(fs), frase: `Los trozos de un solo dato ya están en su sitio. Ordenada tras ${k} ${k === 1 ? 'nivel' : 'niveles'}.` });
  return { laminas: l, sale, niveles: k };
}
export const ultimo = (g: number[]) => g.length - 1, medio = (g: number[]) => g.length >> 1;
/* 21.2 */
export function lomuto(xs0: number[]): Orden & { p: number } {
  const xs = [...xs0], n = xs.length, piv = xs[n - 1], l: Lamina[] = []; let i = 0;
  const foto = (frase: string, j: number) => l.push({ html: barras(xs, (k) => (k === n - 1 ? 'pivote' : k === j ? 'actual' : k < i ? 'menor' : k < j ? 'otro' : ''), (k) => [k === i ? 'i' : '', k === j ? 'j' : ''].filter(Boolean).join(' ')), frase });
  foto(`El pivote es el último, el ${piv}. «i» dice dónde irá el próximo menor.`, -1);
  for (let j = 0; j < n - 1; j++) { const v = xs[j]; if (v < piv) { [xs[i], xs[j]] = [xs[j], xs[i]]; const antes = i++; foto(antes === j ? `${v} es menor que ${piv}: ya está en su zona. Avanza i.` : `${v} es menor que ${piv}: se cambia con el ${xs[j]} y avanza i.`, j); } else foto(`${v} no es menor que ${piv}: se queda donde está.`, j); }
  [xs[i], xs[n - 1]] = [xs[n - 1], xs[i]];
  l.push({ html: barras(xs, (k) => (k === i ? 'encontrado' : k < i ? 'menor' : 'otro')), frase: `El pivote pasa a la posición ${i}. Ese es su sitio definitivo.` });
  return { laminas: l, sale: xs, p: i };
}
/* 21.3 */
export function hoare(xs0: number[]): Orden & { p: number } {
  const xs = [...xs0], n = xs.length, piv = xs[(n - 1) >> 1], l: Lamina[] = []; let i = -1, j = n;
  const foto = (frase: string, e: Estado = 'actual') => l.push({ html: operacion(`pivote: ${piv}`) + barras(xs, (k) => (k === i || k === j ? e : k < i ? 'menor' : k > j ? 'otro' : ''), (k) => [k === i ? 'i' : '', k === j ? 'j' : ''].filter(Boolean).join(' ')), frase });
  foto(`El pivote es el valor del medio, el ${piv}. Dos marcadores entran por los extremos.`);
  for (;;) {
    do i++; while (xs[i] < piv); do j--; while (xs[j] > piv);
    if (i >= j) { foto(`${i === j ? 'Se encuentran' : 'Se cruzan'}: el corte va después de la posición ${j}.`); l.push({ html: filas([{ g: [cel(xs.slice(0, j + 1), 'menor'), cel(xs.slice(j + 1), 'otro')] }]), frase: `A la izquierda, ninguno mayor que ${piv}; a la derecha, ninguno menor.` }); return { laminas: l, sale: xs, p: j }; }
    foto(`i para en el ${xs[i]}, que no es menor que ${piv}. j para en el ${xs[j]}, que no es mayor.`);
    [xs[i], xs[j]] = [xs[j], xs[i]]; foto('Los dos estaban en el lado equivocado, o son iguales al pivote: se intercambian.', 'pivote');
  }
}
/* 21.5 */
export function comparaQuick(xs0: number[], elige: (g: number[]) => number): number { let c = 0; const pila = [xs0]; while (pila.length) { const g = pila.pop()!; if (g.length < 2) continue; c += g.length - 1; const p = g[elige(g)]; pila.push(g.filter((x) => x < p), g.filter((x) => x > p)); } return c; }
/* 21.6 */
export function tresPartes(xs0: number[], piv: number): Orden & { a: number; b: number } {
  const xs = [...xs0], l: Lamina[] = []; let a = 0, i = 0, b = xs.length - 1;
  const foto = (frase: string, fin = false) => l.push({ html: operacion(`pivote: ${piv}`) + barras(xs, (k) => (k < a ? 'menor' : k > b ? 'otro' : k < i || fin ? 'pivote' : k === i ? 'actual' : ''), (k) => (fin ? '' : [k === a ? 'a' : '', k === i ? 'i' : '', k === b ? 'b' : ''].filter(Boolean).join(' '))), frase });
  foto('Tres zonas: menores, iguales y mayores. Al principio, las tres están vacías.');
  while (i <= b) { const v = xs[i]; if (v < piv) { [xs[a], xs[i]] = [xs[i], xs[a]]; a++; i++; foto(`${v} es menor: a la zona de la izquierda.`); } else if (v > piv) { [xs[b], xs[i]] = [xs[i], xs[b]]; b--; foto(`${v} es mayor: a la zona de la derecha. Lo que llega a cambio aún no se ha mirado.`); } else { i++; foto(`${v} es igual: se queda en el centro.`); } }
  foto(`Los ${b - a + 1} iguales ya están en su sitio: no se vuelven a tocar.`, true);
  return { laminas: l, sale: xs, a, b };
}
/* 21.7 */
export function quickselect(xs: number[], k: number): { laminas: Lamina[]; r: number } {
  let g = [...xs], q = k; const fs: { g: Celda[][] }[] = [{ g: [cel(g)] }], l: Lamina[] = [{ html: filas(fs), frase: `Queremos el ${k}.º menor, sin ordenar todo.` }];
  for (;;) {
    const p = g[g.length - 1], a = g.filter((x) => x < p), b = g.filter((x) => x > p), donde = q <= a.length ? 0 : q === a.length + 1 ? 1 : 2;
    fs.push({ g: [cel(a, donde === 0 ? '' : 'fuera'), cel([p], donde === 1 ? 'encontrado' : 'pivote'), cel(b, donde === 2 ? '' : 'fuera')].filter((x) => x.length) });
    l.push({ html: filas(fs), frase: donde === 1 ? `Pivote ${p}, con ${a.length} ${a.length === 1 ? 'menor' : 'menores'}: es justo el que buscamos. La respuesta es ${p}.` : donde === 0 ? `Pivote ${p}, con ${a.length} menores: está entre ellos. El resto se olvida.` : `Pivote ${p}, con ${a.length} ${a.length === 1 ? 'menor' : 'menores'}: está a la derecha. Allí es el ${q - a.length - 1}.º menor.` });
    if (donde === 1) return { laminas: l, r: p }; if (donde === 0) g = a; else { g = b; q -= a.length + 1; }
  }
}

/* 22.1 */
export function decisiones(o: string): Lamina[] {
  const v = num(o), abc = 'abc'; let ps = ['abc', 'acb', 'bac', 'bca', 'cab', 'cba'];
  const pinta = (vivas: string[]) => filas([{ g: [cel(['abc', 'acb', 'bac', 'bca', 'cab', 'cba'], (i) => (vivas.includes(['abc', 'acb', 'bac', 'bca', 'cab', 'cba'][i]) ? (vivas.length === 1 ? 'encontrado' : 'menor') : 'fuera'))] }], 64);
  const l: Lamina[] = [{ html: operacion(`a = ${v[0]} · b = ${v[1]} · c = ${v[2]}`) + pinta(ps), frase: 'Tres datos se pueden ordenar de 6 maneras. El algoritmo no sabe cuál es: solo puede comparar.' }];
  for (const [x, y] of [[0, 1], [1, 2], [0, 2]]) { if (ps.length === 1) break; const si = v[x] < v[y], antes = ps.length, q = ps.filter((p) => (p.indexOf(abc[x]) < p.indexOf(abc[y])) === si); if (q.length === antes) continue; ps = q; l.push({ html: operacion(`¿${abc[x]} < ${abc[y]}? ${si ? 'Sí' : 'No'}`) + pinta(ps), frase: `${v[x]} ${si ? 'es' : 'no es'} menor que ${v[y]}. ${ps.length === 1 ? `Queda una sola: el orden es ${[...ps[0]].map((c) => v[abc.indexOf(c)]).join(', ')}.` : `De ${antes} maneras quedan ${ps.length}.`}` }); }
  return l;
}
/* 22.2 */
export function conteo(xs: number[]): Orden {
  const m = Math.max(...xs), c = Array(m + 1).fill(0), l: Lamina[] = [], sale: number[] = [];
  const foto = (frase: string, k: number, v = -1) => l.push({ html: filas([{ g: [cel(xs, (i) => (i === k ? 'actual' : i < k ? 'fuera' : ''))], nota: 'datos' }, { g: [cel(c.map((_, i) => i), (i) => (i === v ? 'pivote' : 'fuera'))], nota: 'valor' }, { g: [cel(c, (i) => (i === v ? 'pivote' : ''))], nota: 'veces' }, { g: [cel([...sale, ...Array(xs.length - sale.length).fill('·')], (i) => (i < sale.length ? 'encontrado' : ''))], nota: 'sale' }], 40), frase });
  foto(`Los datos van de 0 a ${m}. Hay una casilla por cada valor posible.`, -1);
  xs.forEach((x, i) => { c[x]++; foto(`Un ${x}: se suma 1 a su casilla.`, i, x); });
  c.forEach((n, v) => { for (let i = 0; i < n; i++) sale.push(v); if (n) foto(`El ${v} salió ${n} ${n === 1 ? 'vez: se escribe una vez' : `veces: se escribe ${n} veces`}.`, xs.length, v); });
  return { laminas: l, sale };
}
/* 22.3 */
export function radix(xs0: number[]): Orden {
  let xs = [...xs0]; const nombres = ['unidades', 'decenas', 'centenas'], w = String(Math.max(...xs)).length, l: Lamina[] = [{ html: filas([{ g: [cel(xs)] }], 52), frase: 'Se ordenan por una cifra cada vez, empezando por la de la derecha.' }];
  for (let k = 0; k < w; k++) {
    const d = (x: number) => Math.floor(x / 10 ** k) % 10, cs: Record<number, number[]> = {}; for (const x of xs) (cs[d(x)] ??= []).push(x);
    l.push({ html: operacion(nombres[k]) + filas([{ g: [cel(xs)] }, { g: [cel(xs.map(d), 'pivote')] }], 52), frase: `Debajo, la cifra de las ${nombres[k]}${k ? '. Si no tiene, cuenta como 0' : ''}.` });
    xs = Object.keys(cs).map(Number).sort((a, b) => a - b).flatMap((c) => cs[c]);
    l.push({ html: operacion(nombres[k]) + filas([{ g: Object.values(cs).map((g) => cel(g, 'encontrado')) }], 52), frase: `Ordenados por esa cifra. Los que tienen la misma siguen en el orden que traían.` });
  }
  l.push({ html: filas([{ g: [cel(xs, 'encontrado')] }], 52), frase: `Tras ${w} pasadas, todo está en orden. Nunca se compararon dos números entre sí.` });
  return { laminas: l, sale: xs };
}
/* 22.4 */
export function porCubetas(xs: number[], n = 5, tope = 100): Orden {
  const d: number[][] = Array.from({ length: n }, () => []), l: Lamina[] = [{ html: cubetas(d), frase: `Cinco cubetas para números de 0 a 99: la 0 guarda del 0 al 19; la 1, del 20 al 39, y así.` }];
  for (const x of xs) { const c = Math.floor((x * n) / tope); d[c].push(x); l.push({ html: operacion(`${x} → cubeta ${c}`) + cubetas(d, c, x, 'encontrado'), frase: `${x} × 5 ÷ 100 da ${c}, sin decimales.` }); }
  d.forEach((g) => g.sort((a, b) => a - b)); l.push({ html: cubetas(d), frase: 'Cada cubeta se ordena por separado. Son muy pocos: la inserción va perfecta.' });
  l.push({ html: filas([{ g: d.filter((g) => g.length).map((g) => cel(g, 'encontrado')) }]), frase: 'Se juntan, de la primera a la última.' });
  return { laminas: l, sale: d.flat() };
}

/* 23.1 y 23.6 */
const fichas = (xs: string[], e: (t: string) => Estado = () => '') => filas([{ g: [cel(xs, (i) => e(xs[i]))] }], 92);
function estable(o: string): Lamina[] {
  const xs = ['Ana 8', 'Beto 5', 'Caro 8', 'Dani 5'], si = o === 'Con uno estable', e = (t: string): Estado => (t.endsWith('8') ? 'menor' : 'pivote');
  return [{ html: fichas(xs, e), frase: 'La lista ya está en orden alfabético. Ahora se ordena por nota.' }, si ? { html: fichas(['Beto 5', 'Dani 5', 'Ana 8', 'Caro 8'], e), frase: 'Beto sigue antes que Dani, y Ana, antes que Caro. Los empates conservan el orden que traían.' } : { html: fichas(['Beto 5', 'Dani 5', 'Caro 8', 'Ana 8'], e), frase: 'Las notas están en orden, pero Caro quedó antes que Ana. El orden alfabético se perdió.' }, { html: fichas(si ? ['Beto 5', 'Dani 5', 'Ana 8', 'Caro 8'] : ['Beto 5', 'Dani 5', 'Caro 8', 'Ana 8'], (t) => (si ? 'encontrado' : t.endsWith('8') ? 'otro' : 'encontrado')), frase: si ? 'Es un orden estable.' : 'También es una lista ordenada por nota, y a veces da igual. Pero no es un orden estable.' }];
}
function llaves(): Lamina[] {
  const xs = [['Eva', 'Lima'], ['Leo', 'Cusco'], ['Ana', 'Lima'], ['Sol', 'Cusco'], ['Beto', 'Lima']], por = (k: number) => (a: string[], b: string[]) => (a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0);
  const pinta = (l: string[][], k: number) => filas([{ g: [cel(l.map((x) => x[1]), (i) => (k === 1 ? (l[i][1] === 'Lima' ? 'menor' : 'pivote') : ''))] }, { g: [cel(l.map((x) => x[0]), k === 0 ? 'encontrado' : '')] }], 78), a = xs.toSorted(por(0)), b = a.toSorted(por(1));
  return [{ html: pinta(xs, -1), frase: 'Queremos ordenar por ciudad y, dentro de cada ciudad, por nombre.' }, { html: pinta(a, 0), frase: 'Primera pasada, por la llave menos importante: el nombre.' }, { html: pinta(b, 1), frase: 'Segunda pasada, estable, por la más importante: la ciudad. Los nombres conservan su orden dentro de cada una.' }];
}
/* 23.2 */
export function tramos(xs: number[]): number[][] { const r: number[][] = []; for (let i = 0; i < xs.length;) { let j = i + 1; if (j < xs.length && xs[j] < xs[i]) { while (j < xs.length && xs[j] < xs[j - 1]) j++; r.push(xs.slice(i, j).reverse()); } else { while (j < xs.length && xs[j] >= xs[j - 1]) j++; r.push(xs.slice(i, j)); } i = j; } return r; }
export function timsort(xs: number[]): Orden {
  const ts = tramos(xs); let i = 0; const crudos = ts.map((t) => xs.slice(i, (i += t.length))), fs: { g: Celda[][] }[] = [{ g: [cel(xs)] }], l: Lamina[] = [{ html: filas(fs), frase: 'Antes de ordenar, mira si ya hay trozos en orden.' }];
  fs.push({ g: crudos.map((t, k) => cel(t, t.length > 1 && t[0] > t[1] ? 'otro' : k % 2 ? 'pivote' : 'menor')) }); l.push({ html: filas(fs), frase: `Hay ${ts.length} tramos. El rosa baja: basta con darle la vuelta.` });
  fs.push({ g: ts.map((t) => cel(t, 'encontrado')) }); l.push({ html: filas(fs), frase: 'Ahora todos los tramos suben.' });
  let gs = ts; while (gs.length > 1) { gs = [...gs.slice(0, -2), mezclaDos(gs.at(-2)!, gs.at(-1)!)]; fs.push({ g: gs.map((t) => cel(t, 'encontrado')) }); l.push({ html: filas(fs), frase: gs.length > 1 ? 'Se mezclan los dos más cortos, que son vecinos.' : 'Última mezcla. Se aprovechó todo el orden que ya había.' }); }
  return { laminas: l, sale: gs[0] };
}
/* 23.3 */
function intro(o: string): Lamina[] {
  const bien = o === 'Pivotes buenos', t = (k: number) => `nivel ${k}`;
  if (bien) { const ns: number[] = []; for (let n = 1000; n > 16; n = n >> 1) ns.push(n); ns.push(15); return ns.map((n, k) => ({ html: operacion(`nivel ${k} de 18`) + horizontales(ns.slice(0, k + 1).map((x, i): [string, number] => [t(i), x])), frase: n === 15 ? 'Con 16 o menos se deja de partir y se usa inserción.' : k ? 'El trozo mayor es la mitad. Va muy bien.' : 'Cada barra dice cuántos datos quedan. Se permiten 2 × log₂ 1000, unos 18 niveles.' })); }
  return [0, 1, 2, 9, 17, 18].map((k) => ({ html: operacion(`nivel ${k} de 18`) + horizontales([0, 1, 2, 9, 17, 18].filter((x) => x <= k).map((x): [string, number] => [t(x), 1000 - x])), frase: k === 0 ? 'Cada barra dice cuántos datos quedan en el trozo. Se permiten unos 18 niveles.' : k === 18 ? 'Se acabaron los niveles. Este trozo se termina con montículo, que nunca pasa de n log n.' : 'Cada pivote separa un solo dato. Mala señal.' }));
}
/* 23.4 */
function patrones(o: string): Lamina[] {
  const b = (xs: number[], frase: string, e?: (i: number) => Estado): Lamina => ({ html: barras(xs, e), frase });
  if (o === 'Ya en orden') { const xs = [1, 2, 3, 4, 5, 6, 7, 8]; return [b(xs, 'No sabe que está en orden. Empieza como un quicksort.'), b(xs, 'Parte con el 5. No ha tenido que mover nada: ¡qué sospechoso!', (i) => (i === 4 ? 'pivote' : i < 4 ? 'menor' : 'otro')), b(xs, 'Prueba una inserción, con permiso para muy pocos movimientos. No necesita ninguno: terminado.', () => 'encontrado')]; }
  if (o === 'Al revés') { const xs = [8, 7, 6, 5, 4, 3, 2, 1]; return [b(xs, 'Mira unos cuantos datos para elegir el pivote.'), b(xs, 'Todas las parejas que miró estaban al revés. Quizá lo esté toda la lista.', (i) => ([2, 4, 6].includes(i) ? 'actual' : '')), b(xs.toReversed(), 'Le da la vuelta entera, que es muy barato.', () => 'otro'), b(xs.toReversed(), 'La inserción de prueba no mueve nada: terminado.', () => 'encontrado')]; }
  const xs = [4, 7, 4, 4, 6, 4, 4], q = tresPartes(xs, 4); return [b(xs, 'Este trozo quedó a la derecha de un pivote que valía 4: aquí no hay nada menor que 4.'), b(xs, 'El nuevo pivote también vale 4. Entonces hay repetidos.', (i) => (i === 3 ? 'pivote' : '')), b(q.sale, 'Aparta todos los iguales de una vez. Ya están en su sitio.', (i) => (i <= q.b ? 'encontrado' : '')), b(q.sale.toSorted((x, y) => x - y), 'Solo quedan dos por ordenar.', () => 'encontrado')];
}
/* 23.5 */
function comparador(o: string): Lamina[] {
  const tx = o === 'Como textos', xs = [10, 9, 1, 25], s = tx ? xs.toSorted((a, b) => (String(a) < String(b) ? -1 : 1)) : xs.toSorted((a, b) => a - b);
  const l: Lamina[] = [{ html: filas([{ g: [cel(xs)] }]), frase: tx ? 'Sin decir nada, algunos lenguajes comparan como si fueran palabras.' : 'La función recibe dos datos y dice cuál va antes, con el signo de su resultado.' }];
  for (const [a, b] of [[10, 9], [9, 25], [1, 10]]) { const r = tx ? (String(a) < String(b) ? -1 : 1) : a - b; l.push({ html: operacion(tx ? `«${a}» y «${b}»` : `${a} − ${b} = ${r}`) + filas([{ g: [cel([a, b], (i) => ((r < 0) === (i === 0) ? 'encontrado' : ''))] }]), frase: tx ? (String(a)[0] === String(b)[0] ? `La primera letra es igual y «${a}» se acaba antes: va delante.` : `Se compara la primera letra: «${String(a)[0]}» y «${String(b)[0]}». Va antes el ${r < 0 ? a : b}.`) : `${r < 0 ? 'Negativo' : 'Positivo'}: va antes el ${r < 0 ? a : b}.` }); }
  l.push({ html: filas([{ g: [cel(s, tx ? 'otro' : 'encontrado')] }]), frase: tx ? 'El resultado: 1, 10, 25, 9. Correcto como palabras, no como números.' : 'El resultado: 1, 9, 10, 25.' });
  return l;
}
/* 23.8 */
export function externo(xs: number[], m: number): Orden {
  const l: Lamina[] = [], tr: number[][] = []; for (let i = 0; i < xs.length; i += m) tr.push(xs.slice(i, i + m));
  l.push({ html: filas([{ g: [cel(xs)], nota: 'disco' }], 34), frase: `${xs.length} datos en el disco, y en la memoria solo caben ${m}.` });
  l.push({ html: filas([{ g: tr.map((t) => cel(t)), nota: 'disco' }], 34), frase: `Se leen de ${m} en ${m}.` });
  tr.forEach((t) => t.sort((a, b) => a - b)); l.push({ html: filas([{ g: tr.map((t) => cel(t, 'menor')), nota: 'disco' }], 34), frase: 'Cada trozo se ordena en la memoria y se escribe otra vez en el disco.' });
  const p = tr.map(() => 0), sale: number[] = [];
  for (let k = 0; k < xs.length; k++) { let g = -1; tr.forEach((t, i) => { if (p[i] < t.length && (g < 0 || t[p[i]] < tr[g][p[g]])) g = i; }); const v = tr[g][p[g]], enMem = tr.map((t, i) => (p[i] < t.length ? t[p[i]] : '·')); sale.push(v); p[g]++; if (k < 4 || k === xs.length - 1) l.push({ html: filas([{ g: tr.map((t, i) => cel(t, (q) => (q < p[i] ? 'fuera' : 'menor'))), nota: 'disco' }, { g: [cel(enMem, (i) => (i === g ? 'actual' : ''))], nota: 'memoria' }, { g: [cel([...sale, ...Array(xs.length - sale.length).fill('·')], (i) => (i < sale.length ? 'encontrado' : ''))], nota: 'sale' }], 34), frase: k === xs.length - 1 ? 'Y así hasta el final. En la memoria nunca hubo más de un dato por trozo.' : `En la memoria, el primero de cada trozo. Sale el menor, el ${v}, y se lee el siguiente de su trozo.` }); }
  return { laminas: l, sale };
}

const CINCO = ['5 2 4 1 3', '1 2 4 3 5', '5 4 3 2 1'], ORDENA = { etiqueta: 'Lista', opciones: CINCO };
export const ordenar: Record<string, Dibujo> = {
  burbuja: { nombre: 'Ordenamiento burbuja', ...ORDENA, hace: (o) => burbuja(num(o)).laminas },
  seleccion: { nombre: 'Ordenamiento por selección', ...ORDENA, hace: (o) => seleccion(num(o)).laminas },
  insercion: { nombre: 'Ordenamiento por inserción', ...ORDENA, hace: (o) => insercion(num(o)).laminas },
  shell: { nombre: 'Ordenamiento Shell', hace: () => shell([8, 5, 3, 7, 1, 6, 2, 4]).laminas },
  cuatro: { nombre: 'Los cuatro, contando pasos', etiqueta: 'Lista', opciones: ['Al azar', 'Casi ordenada', 'Al revés'], hace: cuatro },
  'insercion-casi': { nombre: 'Inserción con una lista casi ordenada', etiqueta: 'Lista', opciones: ['2 1 3 4 6 5 7 8', '1 2 3 4 5 6 7 8'], hace: (o) => insercion(num(o)).laminas },
  mezcla: { nombre: 'Dividir y mezclar', hace: () => mezcla([6, 3, 8, 1, 7, 2, 5, 4]).laminas },
  'mezclar-dos': { nombre: 'Mezclar dos listas ordenadas', hace: () => mezclarDos([2, 5, 8], [1, 4, 6, 9]).laminas },
  niveles: { nombre: 'Cuánto cuesta cada nivel', etiqueta: 'Tamaño', opciones: ['8 datos', '16 datos'], hace: niveles },
  'abajo-arriba': { nombre: 'De abajo hacia arriba', etiqueta: 'Lista', opciones: ['6 3 8 1 7 2 5 4', '6 3 8 1 7'], hace: (o) => abajoArriba(num(o)).laminas },
  inversiones: { nombre: 'Contar inversiones al mezclar', hace: () => mezclarDos([2, 5, 8], [1, 4, 9], true).laminas },
  'mezcla-enlazada': { nombre: 'Ordenar una lista enlazada', hace: enlazada },
  quick: { nombre: 'La idea de quicksort', hace: () => nivelesQuick([6, 2, 8, 1, 7, 3, 4], ultimo).laminas },
  lomuto: { nombre: 'Partición de Lomuto', hace: () => lomuto([6, 2, 8, 1, 7, 3, 4]).laminas },
  hoare: { nombre: 'Partición de Hoare', hace: () => hoare([6, 2, 8, 4, 7, 3, 1]).laminas },
  pivote: { nombre: 'El mismo arreglo con otro pivote', etiqueta: 'Pivote', opciones: ['El último', 'El del medio'], hace: (o) => nivelesQuick([1, 2, 3, 4, 5, 6, 7], o === 'El último' ? ultimo : medio).laminas },
  'peor-quick': { nombre: 'Comparaciones de quicksort', etiqueta: 'Pivote', opciones: ['El último', 'El del medio'], hace: (o) => [10, 20, 50, 100].map((n) => { const f = o === 'El último' ? ultimo : medio, a = comparaQuick(azar(n), f), b = comparaQuick(lista('', n).sort((x, y) => x - y), f); return { html: operacion(`${n} datos`) + horizontales([['Al azar', a], ['Ordenada', b]]), frase: b > a ? `Con la lista ya ordenada hace ${mil(b)} comparaciones: todas las parejas.` : `Con la lista ordenada parte justo por el centro: ${mil(b)} comparaciones.` }; }) },
  // Medido el 2026-12-23 en Node 24 con un millón de decimales al azar: mediana de 7 vueltas
  medido: { nombre: 'Un millón de números, medido', hace: () => ([['Comparaciones', [28_100_000, 18_700_000, 36_800_000], 'La mezcla es la que menos compara. Si solo contara eso, ganaría ella.'], ['Escrituras', [9_400_000, 20_000_000, 38_100_000], 'Quicksort escribe la mitad que la mezcla: solo mueve lo que está en el lado equivocado.'], ['Milisegundos', [171, 254, 267], 'Y en el reloj gana quicksort. En otra máquina o con otros datos cambiarán las cifras.']] as [string, number[], string][]).map(([t, v, frase]) => ({ html: operacion(t) + horizontales([['Quicksort', v[0]], ['Mezcla', v[1]], ['Montículo', v[2]]]), frase })) },
  'tres-partes': { nombre: 'Partición en tres partes', hace: () => tresPartes([4, 1, 4, 7, 4, 2, 6], 4).laminas },
  quickselect: { nombre: 'Quickselect', etiqueta: 'Buscar', opciones: ['El 3.º menor', 'El 6.º menor'], hace: (o) => quickselect([6, 2, 8, 1, 7, 3, 4], num(o)[0]).laminas },
  decisiones: { nombre: 'Qué se aprende con cada comparación', etiqueta: 'Datos', opciones: ['3 1 2', '1 2 3', '2 3 1'], hace: decisiones },
  conteo: { nombre: 'Ordenamiento por conteo', hace: () => conteo([3, 0, 2, 3, 0, 5]).laminas },
  radix: { nombre: 'Radix, cifra a cifra', hace: () => radix([170, 45, 75, 90, 2, 24, 66]).laminas },
  cubetas: { nombre: 'Ordenamiento por cubetas', hace: () => porCubetas([42, 7, 58, 31, 49, 12, 85, 37]).laminas },
  estable: { nombre: 'Estable o no', etiqueta: 'Ordenar', opciones: ['Con uno estable', 'Con uno que no lo es'], hace: estable },
  timsort: { nombre: 'Los tramos de Timsort', hace: () => timsort([1, 4, 7, 9, 6, 3, 2, 5, 8]).laminas },
  introsort: { nombre: 'Introsort vigila la profundidad', etiqueta: 'Suerte', opciones: ['Pivotes buenos', 'Pivotes malos'], hace: intro },
  patrones: { nombre: 'Pdqsort busca patrones', etiqueta: 'Lista', opciones: ['Ya en orden', 'Al revés', 'Muchos iguales'], hace: patrones },
  comparador: { nombre: 'Lo que decide el comparador', etiqueta: 'Comparar', opciones: ['Como textos', 'Como números'], hace: comparador },
  'varias-llaves': { nombre: 'Ordenar por ciudad y nombre', hace: llaves },
  externo: { nombre: 'Ordenar más datos de los que caben', hace: () => externo([7, 2, 9, 4, 1, 8, 3, 6, 5], 3).laminas },
};
