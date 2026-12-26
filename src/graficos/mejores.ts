// Gráficos de la sección 64: los k mejores con montículos. Cada lámina sale de ejecutar el algoritmo.
import { arbol, fila, hilera, operacion, type Estado, type T } from './arboles.ts';
import { AMARILLO, CELESTE, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { COLOR, GRIS, lista, rejilla, rotulo } from './red.ts';

/** Un montículo pequeño, dibujado como árbol desde una lista ya ordenada (que siempre lo es) */
const heap = (xs: (number | string)[], i = 0): T | null => (i < xs.length ? { v: xs[i], id: i, h: [heap(xs, 2 * i + 1), heap(xs, 2 * i + 2)] } : null);
const veces = (n: number) => `${n} ${n === 1 ? 'vez' : 'veces'}`;

/* 64.1 */
export function cubetas(xs: number[], k: number): { sale: number[]; laminas: Lamina[] } {
  const c = new Map<number, number>(), l: Lamina[] = [], b: number[][] = Array.from({ length: xs.length + 1 }, () => []), sale: number[] = [];
  const cuenta = () => rotulo('cuántas veces') + (c.size ? rejilla([[...c.values()]], () => '', { cab: [...c.keys()], w: 50, h: 32 }) : operacion('—')), cubo = (e: number) => rotulo('cubetas, por número de veces') + rejilla([b.map((x) => x.join(' ') || '·')], (_, j): Estado => (j === e ? 'actual' : b[j].length ? 'celeste' : ''), { cab: b.map((_, j) => j), w: 50, h: 34 });
  l.push({ html: hilera(xs, () => ''), frase: `¿Cuáles son los ${k} números más repetidos?` }); xs.forEach((x) => c.set(x, (c.get(x) ?? 0) + 1)); l.push({ html: hilera(xs, () => 'fuera') + cuenta(), frase: 'Primero se cuenta cada uno, en una pasada.' });
  for (const [x, v] of c) { b[v].push(x); l.push({ html: cuenta() + cubo(v), frase: `El ${x} sale ${veces(v)}: va a la cubeta ${v}.` }); }
  for (let v = xs.length; v > 0 && sale.length < k; v--) if (b[v].length) { sale.push(...b[v]); l.push({ html: cubo(v) + fila('elegidos', sale.slice(0, k), () => 'encontrado'), frase: `De la cubeta más alta hacia abajo. En la ${v}: ${lista(b[v])}.${sale.length >= k ? ` Ya hay ${k}.` : ''}` }); }
  return { sale: sale.slice(0, k), laminas: l };
}
/* 64.2 */
export type P = [number, number];
export function puntos(ps: P[], k: number): { sale: P[]; laminas: Lamina[] } {
  const d = ([x, y]: P) => x * x + y * y, X = (x: number) => 215 + x * 26, Y = (y: number) => 116 - y * 24, m: P[] = [], l: Lamina[] = [];
  const plano = (i: number, r: number) => svg('0 0 430 226', `<path d="M75 116H355M215 6V220" stroke="${GRIS}" stroke-width="1.5"/>${r ? `<ellipse cx="215" cy="116" rx="${Math.sqrt(r) * 26}" ry="${Math.sqrt(r) * 24}" fill="none" stroke="${AMARILLO}" stroke-width="2" stroke-dasharray="5 4"/>` : ''}${ps.map((p, j) => { const c = j === i ? COLOR.actual : m.includes(p) ? COLOR.encontrado : j < i || i < 0 && r ? GRIS : CELESTE; return `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="8" fill="${c}" stroke="${VIOLETA}" stroke-width="2"/><text x="${X(p[0]) + 14}" y="${Y(p[1]) - 13}" font-size="13" fill="#fff">${p.join(',')}</text>`; }).join('')}`, 'mapa');
  const foto = (i: number, frase: string) => l.push({ html: plano(i, m.length === k ? d(m[0]) : 0) + fila('elegidos (el peor, primero)', m.map((p) => `${p} → ${d(p)}`), (j) => (j === 0 && m.length === k ? 'aviso' : 'encontrado')), frase }); foto(-1, `¿Cuáles son los ${k} más cercanos al centro? Se guardan ${k}, con el peor de ellos a mano.`);
  ps.forEach((p, i) => { let f: string; const s = `${p.join(',')} está a ${p.map((v) => `${v < 0 ? `(${v})` : v}²`).join(' + ')} = ${d(p)}.`; if (m.length < k) { m.push(p); f = `${s} Entra: hay sitio.`; } else if (d(p) < d(m[0])) { const v = m[0]; m[0] = p; f = `${s} Mejor que ${v.join(',')}, que está a ${d(v)}: lo sustituye.`; } else f = `${s} No mejora al peor, que está a ${d(m[0])}. Fuera.`; m.sort((a, b) => d(b) - d(a)); foto(i, f); });
  foto(-1, `Los ${k} más cercanos son ${lista(m.map((p) => p.join(',')))}. Dentro del círculo no hay nadie más.`); return { sale: m, laminas: l };
}
/* 64.3 */
export function mezcla(ls: number[][]): { sale: number[]; laminas: Lamina[] } {
  const pos = ls.map(() => 0), sale: number[] = [], l: Lamina[] = [], cabezas = () => ls.map((x, i) => [x[pos[i]], i]).filter(([v]) => v !== undefined).sort((a, b) => a[0] - b[0]);
  const foto = (frase: string, ult = -1) => { const h = cabezas(); l.push({ html: rejilla(ls, (f, c): Estado => (c < pos[f] ? 'fuera' : c === pos[f] ? 'celeste' : ''), { lado: ls.map((_, i) => `lista ${i + 1}`), w: 46, h: 30 }) + (h.length ? rotulo('montículo de cabezas') + arbol(heap(h.map(([v]) => v)), { e: (i) => (i === 0 ? 'aviso' : ''), alto: h.length > 1 ? 110 : 52 }) : '') + fila('salen', sale, (i) => (i === ult ? 'actual' : 'encontrado')), frase }); }; foto('En el montículo, solo la cabeza de cada lista. La menor de todas tiene que ser una de ellas.');
  while (cabezas().length) { const [v, i] = cabezas()[0]; sale.push(v); pos[i]++; const s = ls[i][pos[i]]; foto(s === undefined ? `Sale el ${v}. La lista ${i + 1} se ha acabado.` : `Sale el ${v}, de la lista ${i + 1}. Entra el siguiente de esa lista: el ${s}.`, sale.length - 1); } return { sale, laminas: l };
}
/* 64.4 */
export function matriz(m: number[][], k: number): { es: number; laminas: Lamina[] } {
  const n = m.length, cu = (x: number) => m.flat().filter((v) => v <= x).length; let a = m[0][0], b = m[n - 1][n - 1]; const l: Lamina[] = [{ html: rejilla(m, () => '', { w: 56, h: 38 }) + operacion(`entre ${a} y ${b}`), frase: `Cada fila y cada columna están en orden. ¿Cuál es el ${k}.º menor? Está entre ${a} y ${b}.` }];
  while (a < b) { const x = Math.floor((a + b) / 2), c = cu(x), si = c >= k; if (si) b = x; else a = x + 1; l.push({ html: rejilla(m, (f, g): Estado => (m[f][g] <= x ? 'celeste' : ''), { w: 56, h: 38 }) + operacion(`entre ${a} y ${b}`), frase: `¿Cuántos hay hasta el ${x}? ${c}. ${si ? `Son ${k} o más: la respuesta es ${x} o menos.` : `Faltan: la respuesta es mayor que ${x}.`}` }); }
  l.push({ html: rejilla(m, (f, g): Estado => (m[f][g] === a ? 'encontrado' : m[f][g] < a ? 'celeste' : ''), { w: 56, h: 38 }) + operacion(`es el ${a}`), frase: `Solo queda el ${a}. Es el primer número con ${k} o más hasta él.` }); return { es: a, laminas: l };
}
/* 64.5 */
export function tareas(t: string, d: number): { n: number; laminas: Lamina[] } {
  const c = new Map<string, number>(); for (const x of t) c.set(x, (c.get(x) ?? 0) + 1); const orden = [...c].sort((a, b) => b[1] - a[1]), mas = orden[0][1], filas: string[][] = Array.from({ length: mas }, () => []), l: Lamina[] = []; let q = 0;
  const foto = (ahora: string, frase: string) => l.push({ html: rejilla(filas.map((f, i) => (i < mas - 1 ? [...f, ...Array(Math.max(0, d + 1 - f.length)).fill('·')] : f.length ? f : ['·'])), (f, k): Estado => (filas[f][k] === undefined ? 'fuera' : filas[f][k] === ahora ? 'actual' : 'celeste'), { lado: filas.map((_, i) => `bloque ${i + 1}`), w: 46, h: 34 }), frase });
  foto('', `La que más se repite sale ${veces(mas)}: hacen falta ${mas} bloques. Todos menos el último miden al menos ${d + 1}.`);
  for (const [x, v] of orden) { if (v === mas) filas.forEach((f) => f.push(x)); else for (let i = 0; i < v; i++) filas[q++ % (mas - 1)].push(x); foto(x, v === mas ? `La ${x} sale ${veces(v)}: una en cada bloque, también en el último.` : v === 1 ? `La ${x} sale 1 vez: va a uno de los primeros bloques.` : `La ${x} sale ${veces(v)}: se reparte entre los primeros bloques, una en cada uno.`); }
  const n = filas.reduce((s, f, i) => s + (i < mas - 1 ? Math.max(f.length, d + 1) : f.length), 0), p = n - t.length; foto('', `En total, ${n} turnos: ${t.length} tareas y ${p === 0 ? 'ninguna pausa' : p === 1 ? '1 pausa' : `${p} pausas`}.`); return { n, laminas: l };
}
/* Reto */
export function invierte(ps: [number, number][], k: number, cap: number): { cap: number; laminas: Lamina[] } {
  const hechos: number[] = [], l: Lamina[] = [], al = (i: number) => ps[i][0] <= cap && !hechos.includes(i); const foto = (ahora: number, frase: string) => l.push({ html: rejilla([ps.map((p) => p[0]), ps.map((p) => p[1])], (_, i): Estado => (i === ahora ? 'actual' : hechos.includes(i) ? 'fuera' : al(i) ? 'celeste' : ''), { lado: ['pide', 'gana'], w: 58, h: 36 }) + operacion(`capital ${cap} · quedan ${k}`), frase }); foto(-1, `Cada columna es un proyecto. En celeste, los que ya se pueden empezar con ${cap}.`);
  while (k > 0) { const xs = ps.map((_, i) => i).filter(al); if (!xs.length) { foto(-1, 'Ninguno está al alcance. Se acabó.'); break; } const i = xs.reduce((a, b) => (ps[b][1] > ps[a][1] ? b : a)); cap += ps[i][1]; k--; hechos.push(i); foto(i, `De los que están al alcance, el que más gana: ${ps[i][1]}. Ahora hay ${cap}.`); }
  if (k === 0) foto(-1, `No quedan más turnos. Capital final: ${cap}.`); return { cap, laminas: l };
}
export const mejores: Record<string, Dibujo> = {
  'kme-cubetas': { nombre: 'Los más repetidos', hace: () => cubetas([5, 3, 5, 9, 3, 5, 7], 2).laminas },
  'kme-puntos': { nombre: 'Los puntos más cercanos', hace: () => puntos([[3, 3], [5, -1], [-2, 4], [1, 1], [0, -3]], 2).laminas },
  'kme-mezcla': { nombre: 'Mezclar varias listas', hace: () => mezcla([[1, 4, 9], [2, 3, 8], [5, 6, 7]]).laminas },
  'kme-matriz': { nombre: 'El 8.º de una matriz ordenada', hace: () => matriz([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8).laminas },
  'kme-tareas': { nombre: 'Tareas con descanso', etiqueta: 'Tareas', opciones: ['AAABBC', 'AAABBBCDE'], hace: (o) => tareas(o, 2).laminas },
  'kme-invierte': { nombre: 'Proyectos al alcance', hace: () => invierte([[0, 2], [2, 5], [7, 50], [0, 1], [90, 99]], 3, 0).laminas },
};
