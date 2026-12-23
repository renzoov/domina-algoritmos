// Gráficos de la sección 47: programación dinámica clásica. Todas las tablas se llenan de verdad, casilla a casilla.
import { fila, hilera, type Estado } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rejilla } from './red.ts';

type Celda = number | '';
type Paso = { v: number; frase: string; mira?: [number, number][] };
/** Llena una tabla casilla a casilla: cada una dice su valor, de dónde sale y por qué */
function llena(alto: number, ancho: number, cab: string[], lado: string[], inicio: (f: number, c: number) => Celda, paso: (d: number[][], f: number, c: number) => Paso, frase0: string, w: number): { d: number[][]; l: Lamina[] } {
  const d: Celda[][] = Array.from({ length: alto }, (_, f) => Array.from({ length: ancho }, (_, c) => inicio(f, c))), l: Lamina[] = [], foto = (frase: string, hoy?: [number, number], mira: [number, number][] = []) => { const z = d.map((x) => [...x]); l.push({ html: rejilla(z, (f, c): Estado => (hoy && f === hoy[0] && c === hoy[1] ? 'actual' : mira.some(([a, b]) => a === f && b === c) ? 'celeste' : z[f][c] === '' ? '' : 'encontrado'), { cab, lado, w, h: 34 }), frase }); };
  foto(frase0); for (let f = 0; f < alto; f++) for (let c = 0; c < ancho; c++) if (d[f][c] === '') { const p = paso(d as number[][], f, c); d[f][c] = p.v; foto(p.frase, [f, c], p.mira); }
  return { d: d as number[][], l };
}
/* 47.1 */
export const CAJAS: [number, number][] = [[1, 1], [3, 4], [4, 5], [5, 7]];
export function mochila(): { mejor: number; laminas: Lamina[] } {
  const { d, l } = llena(5, 8, Array.from({ length: 8 }, (_, i) => `${i}kg`), ['nada', ...CAJAS.map(([k, v]) => `${k}kg $${v}`)], (f) => (f ? '' : 0), (t, f, c) => { const [k, v] = CAJAS[f - 1], sin = t[f - 1][c]; if (k > c) return { v: sin, mira: [[f - 1, c]], frase: `En ${c} kg no cabe la caja de ${k} kg. Se queda lo de arriba: ${sin}.` }; const con = v + t[f - 1][c - k]; return { v: Math.max(sin, con), mira: [[f - 1, c], [f - 1, c - k]], frase: `Sin la caja, ${sin}. Con ella, ${v} + ${t[f - 1][c - k]} = ${con}. Mejor ${Math.max(sin, con)}.` }; }, 'Cada fila añade una caja. Cada columna es una mochila de ese tamaño. Sin cajas, todo vale 0.', 42);
  l.push({ html: l.at(-1)!.html, frase: `Con las cuatro cajas y 7 kg: ${d[4][7]}.` }); return { mejor: d[4][7], laminas: l };
}
/* 47.2 */
export function monedas(contar: boolean): { r: number; laminas: Lamina[] } {
  const M = [1, 3, 4], T = 6;
  if (contar) { const { d, l } = llena(4, 7, Array.from({ length: 7 }, (_, i) => String(i)), ['ninguna', 'y de 1', 'y de 3', 'y de 4'], (f, c) => (c === 0 ? 1 : f ? '' : 0), (t, f, c) => { const m = M[f - 1], a = t[f - 1][c]; if (m > c) return { v: a, mira: [[f - 1, c]], frase: `La de ${m} no cabe en ${c}: las mismas maneras que antes, ${a}.` }; return { v: a + t[f][c - m], mira: [[f - 1, c], [f, c - m]], frase: `Sin la de ${m}: ${a}. Con al menos una: ${t[f][c - m]}. Total, ${a + t[f][c - m]}.` }; }, 'Cada fila permite una moneda más. Pagar 0 se puede de una manera: no dando nada.', 48); return { r: d[3][6], laminas: l }; }
  const d: Celda[] = [0, '', '', '', '', '', ''], l: Lamina[] = [], foto = (frase: string, i = -1, mira: number[] = []) => { const z = [...d]; l.push({ html: fila('monedas', M) + hilera(z, (k) => (k === i ? 'actual' : mira.includes(k) ? 'celeste' : z[k] === '' ? '' : 'encontrado'), (k) => String(k)), frase }); }; foto('Arriba, el total que hay que pagar. Dentro, el menor número de monedas. Para pagar 0, ninguna.');
  for (let i = 1; i <= T; i++) { const de = M.filter((m) => m <= i); d[i] = 1 + Math.min(...de.map((m) => d[i - m] as number)); foto(`Para ${i}: ${de.map((m) => `una de ${m} y ${d[i - m]} más`).join('; ')}. Lo mejor, ${d[i]}.`, i, de.map((m) => i - m)); } return { r: d[T] as number, laminas: l };
}
/* 47.3 y 47.4 */
export function comun(a: string, b: string): { r: number; laminas: Lamina[] } {
  const { d, l } = llena(a.length + 1, b.length + 1, ['·', ...b], ['·', ...a], (f, c) => (f && c ? '' : 0), (t, f, c) => (a[f - 1] === b[c - 1] ? { v: t[f - 1][c - 1] + 1, mira: [[f - 1, c - 1]], frase: `${a[f - 1]} y ${b[c - 1]} son iguales: la diagonal más 1.` } : { v: Math.max(t[f - 1][c], t[f][c - 1]), mira: [[f - 1, c], [f, c - 1]], frase: `${a[f - 1]} y ${b[c - 1]} son distintas: la mayor entre arriba e izquierda.` }), 'Con una palabra vacía no hay nada en común: ceros en los bordes.', 48); l.at(-1)!.frase += ` Final: ${d[a.length][b.length]} letras en común.`; return { r: d[a.length][b.length], laminas: l };
}
export function edita(a: string, b: string): { r: number; d: number[][]; laminas: Lamina[] } {
  const { d, l } = llena(a.length + 1, b.length + 1, ['·', ...b], ['·', ...a], (f, c) => (f && c ? '' : f + c), (t, f, c) => { if (a[f - 1] === b[c - 1]) return { v: t[f - 1][c - 1], mira: [[f - 1, c - 1]], frase: `${a[f - 1]} y ${b[c - 1]} son iguales: gratis. Se copia la diagonal.` }; const x = [t[f - 1][c - 1], t[f - 1][c], t[f][c - 1]], m = Math.min(...x); return { v: m + 1, mira: [[f - 1, c - 1], [f - 1, c], [f, c - 1]], frase: `${a[f - 1]} y ${b[c - 1]}: cambiar ${x[0]}, borrar ${x[1]}, añadir ${x[2]}. El menor, más 1: ${m + 1}.` }; }, `De una palabra vacía a ${b} hay que añadir todo. De ${a} a una vacía, borrarlo todo.`, 48); l.at(-1)!.frase += ` En total, ${d[a.length][b.length]} cambios.`; return { r: d[a.length][b.length], d, laminas: l };
}
/* 47.5 */
export const SUBE = [3, 1, 4, 1, 5, 9, 2, 6];
export function subida(xs: number[]): { r: number; d: number[]; laminas: Lamina[] } {
  const d: number[] = [], l: Lamina[] = [{ html: fila('números', xs), frase: '¿Cuántos se pueden elegir, de izquierda a derecha, de modo que siempre suban? No hace falta que estén seguidos.' }]; xs.forEach((x, i) => { const men = xs.slice(0, i).map((_, j) => j).filter((j) => xs[j] < x), m = Math.max(0, ...men.map((j) => d[j])); d.push(m + 1); const z: Celda[] = xs.map((_, k) => d[k] ?? ''), e = (k: number): Estado => (k === i ? 'actual' : men.includes(k) ? 'celeste' : k < i ? 'encontrado' : ''); l.push({ html: fila('números', xs, e) + fila('la subida más larga que acaba aquí', z, e), frase: men.length ? `Antes del ${x}, más pequeños: ${lista(men.map((j) => xs[j]))}. El que más tiene, ${m}. Con este, ${m + 1}.` : `Antes del ${x} no hay ninguno menor. Empieza de nuevo: 1.` }); }); l.push({ html: l.at(-1)!.html, frase: `La respuesta es la mayor de la fila: ${Math.max(...d)}. No tiene por qué ser la última.` }); return { r: Math.max(...d), d, laminas: l };
}
export function finales(xs: number[]): { r: number; laminas: Lamina[] } {
  const f: number[] = [], l: Lamina[] = [{ html: fila('números', xs) + fila('el menor final de cada largo', []), frase: 'En la casilla k se guarda el número más pequeño en el que puede acabar una subida de ese largo.' }]; xs.forEach((x, i) => { let p = f.findIndex((y) => y >= x); const nuevo = p < 0, a = f[p]; if (nuevo) p = f.length; f[p] = x; const z = [...f]; l.push({ html: fila('números', xs, (k) => (k === i ? 'actual' : k < i ? 'fuera' : '')) + fila('el menor final de cada largo', z, (k) => (k === p ? 'actual' : 'encontrado')), frase: nuevo ? `${x} es mayor que todos: ya hay una subida de ${f.length}.` : a === x ? `El ${x} ya estaba. No cambia nada.` : `${x} entra en lugar del ${a}: acabar más bajo deja más sitio para seguir.` }); }); l.at(-1)!.frase += ` Final: ${f.length} casillas, ${f.length} números.`; return { r: f.length, laminas: l };
}
/* 47.6 */
export function parte(xs: number[]): { ok: boolean; laminas: Lamina[] } {
  const M = xs.reduce((a, b) => a + b, 0) / 2, s = new Set([0]), pinta = (nue: Set<number>) => { const t = new Set(s); return hilera(Array.from({ length: M + 1 }, (_, i) => (t.has(i) ? 'sí' : '')), (i) => (nue.has(i) ? 'actual' : t.has(i) ? 'encontrado' : ''), (i) => String(i)); }, l: Lamina[] = [{ html: fila('números', xs) + pinta(new Set()), frase: `Suman ${M * 2}. Cada mitad debe sumar ${M}. ¿Qué sumas se pueden formar? Al principio, solo 0.` }];
  xs.forEach((x, i) => { const n = new Set([...s].map((a) => a + x).filter((a) => a <= M && !s.has(a))); n.forEach((a) => s.add(a)); l.push({ html: fila('números', xs, (k) => (k === i ? 'actual' : k < i ? 'fuera' : '')) + pinta(n), frase: `Con el ${x}, a cada suma se le puede añadir ${x}. ${n.size ? `${n.size > 1 ? 'Nuevas' : 'Nueva'}: ${lista([...n].sort((a, b) => a - b))}.` : 'Ninguna nueva.'}` }); }); l.at(-1)!.frase += s.has(M) ? ` El ${M} se puede: hay reparto.` : ` El ${M} no se puede.`; return { ok: s.has(M), laminas: l };
}
/* 47.7 */
export const LADOS = [10, 20, 5, 30, 6];
export function matrices(p: number[]): { r: number; laminas: Lamina[] } {
  const n = p.length - 1, N = 'ABCD', d: Celda[][] = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : ''))), l: Lamina[] = [], foto = (frase: string, a = -1, b = -1, mira: string[] = []) => { const z = d.map((x) => [...x]); l.push({ html: rejilla(z, (i, j) => (i === a && j === b ? 'actual' : mira.includes(`${i}${j}`) ? 'celeste' : j < i ? 'fuera' : z[i][j] === '' ? '' : 'encontrado'), { cab: [...N].map((x) => `a ${x}`), lado: [...N].map((x) => `de ${x}`), w: 76, h: 38 }), frase }); }; foto(`${[...N].map((x, i) => `${x} es ${p[i]}×${p[i + 1]}`).join(', ')}. Una sola matriz no cuesta nada.`);
  for (let k = 2; k <= n; k++) for (let i = 0; i + k <= n; i++) { const j = i + k - 1, op = Array.from({ length: k - 1 }, (_, q) => { const c = i + q; return { c, v: (d[i][c] as number) + (d[c + 1][j] as number) + p[i] * p[c + 1] * p[j + 1] }; }), m = op.reduce((a, b) => (b.v < a.v ? b : a)); d[i][j] = m.v; const nom = (a: number, b: number) => N.slice(a, b + 1); foto(op.length === 1 ? `${nom(i, j)}: ${p[i]} × ${p[i + 1]} × ${p[j + 1]} = ${m.v}.` : `${nom(i, j)}: ${op.map((o) => `${nom(i, o.c)}·${nom(o.c + 1, j)} ${o.v}`).join('; ')}. Mejor ${m.v}.`, i, j, [`${i}${m.c}`, `${m.c + 1}${j}`]); } return { r: d[0][n - 1] as number, laminas: l };
}
/* 47.8 */
export const PRECIOS = [1, 5, 8, 9, 10, 17, 17, 20];
export function varilla(p: number[]): { d: number[]; trozos: number[]; laminas: Lamina[] } {
  const d = [0], c = [0], l: Lamina[] = [], foto = (frase: string, i = 0, mira = -1) => { const z: Celda[] = Array.from({ length: p.length + 1 }, (_, k) => d[k] ?? ''); l.push({ html: hilera(['', ...p], (k) => (k === i - mira && mira >= 0 ? 'otro' : k ? '' : 'fuera'), (k) => (k ? `${k} m` : 'precio')) + hilera(z, (k) => (k === i && i ? 'actual' : k === mira ? 'celeste' : z[k] === '' ? '' : 'encontrado'), (k) => (k ? String(k) : 'mejor')), frase }); }; foto('Arriba, el precio de un trozo de cada largo. Debajo, lo mejor que se saca de una varilla de ese largo.');
  for (let i = 1; i <= p.length; i++) { let b = 0, q = 0; for (let t = 1; t <= i; t++) if (p[t - 1] + d[i - t] > b) { b = p[t - 1] + d[i - t]; q = t; } d[i] = b; c[i] = q; foto(q === i ? `De ${i} m: entera, ${b}. Ningún corte lo mejora.` : `De ${i} m: un trozo de ${q} (${p[q - 1]}) y lo mejor con ${i - q} (${d[i - q]}). Total ${b}.`, i, i - q); } const tr: number[] = []; for (let i = p.length; i; i -= c[i]) tr.push(c[i]); return { d, trozos: tr, laminas: l };
}
export const tablasPd: Record<string, Dibujo> = {
  'cla-mochila': { nombre: 'La tabla de la mochila', hace: () => mochila().laminas }, 'cla-monedas': { nombre: 'Pagar 6 con monedas de 1, 3 y 4', etiqueta: 'Pregunta', opciones: ['Menos monedas', 'Cuántas maneras'], hace: (o) => monedas(o === 'Cuántas maneras').laminas }, 'cla-comun': { nombre: 'Lo que tienen en común', etiqueta: 'Palabras', opciones: ['GASTO y GATOS', 'PLAZA y PALA'], hace: (o) => comun(...(o.split(' y ') as [string, string])).laminas },
  'cla-edita': { nombre: 'De una palabra a otra', etiqueta: 'Palabras', opciones: ['CASA → CALLE', 'PATO → GATOS'], hace: (o) => edita(...(o.split(' → ') as [string, string])).laminas }, 'cla-subida': { nombre: 'La subida más larga', etiqueta: 'Manera', opciones: ['Mirar atrás', 'Guardar los finales'], hace: (o) => (o === 'Mirar atrás' ? subida(SUBE) : finales(SUBE)).laminas }, 'cla-parte': { nombre: 'Qué sumas se pueden formar', etiqueta: 'Números', opciones: ['7, 5, 4 y 2', '7, 5 y 4'], hace: (o) => parte(o.match(/\d+/g)!.map(Number)).laminas },
  'cla-matrices': { nombre: 'Dónde poner los paréntesis', hace: () => matrices(LADOS).laminas }, 'cla-varilla': { nombre: 'Cortar la varilla', hace: () => varilla(PRECIOS).laminas },
};
