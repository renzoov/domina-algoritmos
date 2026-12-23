// Gráficos de la sección 46: programación dinámica.
import { arbol, fila, hilera, operacion, type Estado, type T } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { rejilla } from './red.ts';

/* 46.1 y 46.2 */
export function fibArbol(n: number): { t: T; de: Record<number, number>; veces: number[] } {
  let id = 0; const de: Record<number, number> = {}, veces = Array(n + 1).fill(0) as number[], f = (k: number): T => { const y = id++; de[y] = k; veces[k]++; return { v: k, id: y, h: k < 2 ? [] : [f(k - 1), f(k - 2)] }; }; return { t: f(n), de, veces };
}
function repite(o: string): Lamina[] {
  const { t, de, veces } = fibArbol(6), k = Number(o.match(/\d/)![0]), pinta = (e: (v: number) => Estado) => arbol(t, { ancho: 21, paso: 52, denso: true, e: (v) => e(Number(v)) });
  return [{ html: pinta(() => ''), frase: `fib(6) sin memoria: ${veces.reduce((a, b) => a + b, 0)} llamadas. Cada círculo es una.` }, { html: pinta((v) => (de[v] === k ? 'otro' : '')), frase: `fib(${k}) se calcula entero ${veces[k]} veces, con todo lo que cuelga debajo.` }, { html: hilera(veces, (i) => (i === k ? 'otro' : 'celeste'), (i) => `f(${i})`), frase: `Preguntas distintas solo hay 7. Lo demás es trabajo repetido.` }];
}
export function memo(n: number): { llamadas: number; laminas: Lamina[] } {
  let id = 0, llamadas = 0; const m: (number | '')[] = Array(n + 1).fill(''), est: Record<number, Estado> = {}, l: Lamina[] = [], mk = (k: number, nuevo: Set<number>): T => { const y = id++; const ya = nuevo.has(k); const h = k < 2 || ya ? [] : [mk(k - 1, nuevo), mk(k - 2, nuevo)]; nuevo.add(k); return { v: k, id: y, h }; }, t = mk(n, new Set());
  const foto = (frase: string, hoy: number, cas = -1) => { const e = { ...est }, c = [...m]; l.push({ html: hilera(c, (i) => (i === cas ? 'actual' : c[i] === '' ? '' : 'encontrado'), (i) => `f(${i})`) + arbol(t, { ancho: 60, paso: 48, e: (v) => (Number(v) === hoy ? 'actual' : e[Number(v)] ?? 'fuera') }), frase }); };
  const va = (x: T): number => { const k = Number(x.v), y = Number(x.id); llamadas++; if (m[k] !== '') { est[y] = 'encontrado'; foto(`¿fib(${k})? Ya está apuntado: ${m[k]}. No se abre esa rama.`, -1, k); return m[k] as number; } if (k < 2) { m[k] = k; est[y] = 'encontrado'; foto(`fib(${k}) es ${k}. Se apunta.`, y, k); return k; } est[y] = 'celeste'; foto(`¿fib(${k})? No está apuntado. Hay que calcularlo.`, y); const r = va(x.h![0]!) + va(x.h![1]!); m[k] = r; est[y] = 'encontrado'; foto(`fib(${k}) = ${m[k - 1]} + ${m[k - 2]} = ${r}. Se apunta.`, y, k); return r; };
  va(t); l.at(-1)!.frase += ` En total, ${llamadas} llamadas.`; return { llamadas, laminas: l };
}
/* 46.3 */
function tabla(o: string): Lamina[] {
  const n = 9, m: (number | '')[] = Array(n + 1).fill(''), l: Lamina[] = [], dos = o === 'Solo dos casillas'; m[0] = 0; m[1] = 1; const cab = (i: number) => String(i);
  l.push({ html: dos ? operacion('a = 0 · b = 1') : hilera(m, (i) => (i < 2 ? 'encontrado' : ''), cab), frase: dos ? 'Para la siguiente solo hacen falta las dos últimas. Lo demás se puede olvidar.' : 'Las dos primeras se saben: 0 y 1. El resto se llena de izquierda a derecha.' });
  for (let i = 2; i <= n; i++) { const a = m[i - 2] as number, b = m[i - 1] as number; m[i] = a + b; const c = [...m]; l.push({ html: dos ? operacion(`a = ${b} · b = ${a + b}`) + fila(`en memoria, después de calcular fib(${i})`, [b, a + b], (k) => (k ? 'actual' : 'celeste')) : hilera(c, (k) => (k === i ? 'actual' : k >= i - 2 && k < i ? 'celeste' : c[k] === '' ? '' : 'encontrado'), cab), frase: `Casilla ${i}: ${a} + ${b} = ${a + b}.` }); } return l;
}
/* 46.4 */
export const CASAS = [6, 7, 1, 3, 8, 2, 4];
export function casas(xs: number[]): { mejor: number[]; elegidas: number[]; laminas: Lamina[] } {
  const d: (number | '')[] = xs.map(() => ''), l: Lamina[] = [], pinta = (i: number, e: (k: number) => Estado) => { const c = [...d]; return fila('hay en cada casa', xs, (k) => (k === i ? 'actual' : '')) + fila('lo mejor hasta aquí', c, (k) => e(k)); }; l.push({ html: pinta(-1, () => ''), frase: 'Siete casas en fila, con monedas. No se pueden elegir dos vecinas. ¿Cuánto se puede reunir?' });
  xs.forEach((x, i) => { const sin = i ? (d[i - 1] as number) : 0, con = x + (i > 1 ? (d[i - 2] as number) : 0); d[i] = Math.max(sin, con); l.push({ html: pinta(i, (k) => (k === i ? 'actual' : k === i - 1 || k === i - 2 ? 'celeste' : d[k] !== '' && k < i ? 'encontrado' : '')), frase: i ? `Con esta casa: ${x}${i > 1 ? ` + ${con - x}` : ''} = ${con}. Sin ella: ${sin}. Mejor ${d[i]}.` : `Con una sola casa: ${x}.` }); });
  const el: number[] = []; for (let i = xs.length - 1; i >= 0; ) if (i && d[i] === d[i - 1]) i--; else { el.unshift(i); i -= 2; } return { mejor: d as number[], elegidas: el, laminas: l };
}
/* 46.5 */
export function escalera(n: number, saltos: number[]): { m: number[]; laminas: Lamina[] } {
  const m = [1], l: Lamina[] = [], W = 420 / (n + 1), pinta = (i: number) => svg('0 0 430 190', Array.from({ length: n + 1 }, (_, k) => { const h = 24 + k * 18, y = 180 - h, de = i > 0 && saltos.includes(i - k), f = k === i ? LIMA : de ? CELESTE : '#1f1433'; return `<rect x="${5 + k * W}" y="${y}" width="${W - 2}" height="${h}" fill="${f}" stroke="${VIOLETA}" stroke-width="2"/><text x="${5 + (k + 0.5) * W}" y="${170}" font-size="12" fill="${k === i || de ? '#0b0712' : '#8f80ad'}">${k}</text>${m[k] !== undefined && k <= i ? `<text x="${5 + (k + 0.5) * W}" y="${y - 11}" font-size="16" fill="${AMARILLO}">${m[k]}</text>` : ''}`; }).join(''), 'mapa'); l.push({ html: pinta(0), frase: 'En amarillo, de cuántas maneras se llega. Al suelo, de una: no haciendo nada.' });
  for (let i = 1; i <= n; i++) { const de = saltos.filter((s) => s <= i).map((s) => i - s); m[i] = de.reduce((a, k) => a + m[k], 0); l.push({ html: pinta(i), frase: de.length > 1 ? `Al ${i} se llega desde ${de.slice(0, -1).join(', ')} y ${de.at(-1)}: ${de.map((k) => m[k]).join(' + ')} = ${m[i]}.` : `Al ${i} solo se llega desde el ${de[0]}: ${m[i]}.` }); } return { m, laminas: l };
}
/* 46.6 y 46.7 */
export const PRECIOS = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]], MURO = [[0, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 0]];
export function cuadricula(contar: boolean): { d: (number | '')[][]; laminas: Lamina[] } {
  const g = contar ? MURO : PRECIOS, d: (number | '')[][] = g.map((f) => f.map(() => '')), l: Lamina[] = [], foto = (f0: number, c0: number, frase: string) => { const z = d.map((f) => [...f]); l.push({ html: rejilla(z.map((f, i) => f.map((x, j) => (contar && g[i][j] ? '#' : x === '' ? (contar ? '' : `(${g[i][j]})`) : x))), (i, j) => (i === f0 && j === c0 ? 'actual' : contar && g[i][j] ? 'aviso' : (i === f0 - 1 && j === c0) || (i === f0 && j === c0 - 1) ? 'celeste' : z[i][j] !== '' ? 'encontrado' : ''), { w: 66, h: 44 }), frase }); };
  foto(-1, -1, contar ? 'De la esquina de arriba a la de abajo, solo hacia la derecha o hacia abajo. Hay un muro.' : 'Entre paréntesis, lo que cuesta pisar cada casilla. ¿Cuál es el camino más barato?');
  g.forEach((f, i) => f.forEach((x, j) => { const a = i ? d[i - 1][j] : undefined, b = j ? d[i][j - 1] : undefined; if (contar) { d[i][j] = i + j === 0 ? 1 : x ? 0 : Number(a ?? 0) + Number(b ?? 0); foto(i, j, i + j === 0 ? 'A la salida se llega de una manera.' : x ? 'Aquí hay un muro: cero caminos.' : a !== undefined && b !== undefined ? `Desde arriba, ${a}. Desde la izquierda, ${b}. Total: ${d[i][j]}.` : 'En el borde solo se llega desde un lado.'); } else { const m = Math.min(Number(a ?? Infinity), Number(b ?? Infinity)); d[i][j] = i + j ? x + m : x; foto(i, j, i + j === 0 ? 'Pisar la salida cuesta 1.' : a !== undefined && b !== undefined ? `Lo más barato entre ${a} y ${b}, más ${x}: ${d[i][j]}.` : `Solo se llega desde un lado: ${m} + ${x} = ${d[i][j]}.`); } })); return { d, laminas: l };
}
export function vuelta(): { camino: string; laminas: Lamina[] } {
  const d = cuadricula(false).d as number[][], l: Lamina[] = [], ruta: string[] = []; let f = 2, c = 3, s = ''; const foto = (frase: string, vec: string[] = []) => { const r = [...ruta]; l.push({ html: rejilla(d, (i, j) => (r.at(-1) === `${i},${j}` ? 'actual' : r.includes(`${i},${j}`) ? 'encontrado' : vec.includes(`${i},${j}`) ? 'celeste' : ''), { w: 66, h: 44 }) + operacion(s ? s : '·'), frase }); };
  ruta.push('2,3'); foto(`La tabla ya está llena: cuesta ${d[2][3]}. ¿Por dónde se pasó? Se empieza por el final.`);
  while (f + c) { const a = f ? d[f - 1][c] : Infinity, b = c ? d[f][c - 1] : Infinity, v = [f ? `${f - 1},${c}` : '', c ? `${f},${c - 1}` : ''], sube = a <= b; s = (sube ? 'A' : 'D') + s; if (sube) f--; else c--; ruta.push(`${f},${c}`); foto(a < Infinity && b < Infinity ? `Arriba hay ${a} y a la izquierda ${b}. Se vino del menor: ${sube ? 'de arriba, bajando (A)' : 'de la izquierda (D)'}.` : `Solo se pudo venir ${sube ? 'de arriba (A)' : 'de la izquierda (D)'}.`, v); }
  l.push({ html: l.at(-1)!.html, frase: `Leído de principio a fin: ${s}. D es derecha y A es abajo.` }); return { camino: s, laminas: l };
}
export const dinamica: Record<string, Dibujo> = {
  'din-repite': { nombre: 'Lo que se repite', etiqueta: 'Mirar', opciones: ['fib(2)', 'fib(3)', 'fib(4)'], hace: repite }, 'din-memo': { nombre: 'Con un cuaderno al lado', hace: () => memo(6).laminas }, 'din-tabla': { nombre: 'Llenar la tabla', etiqueta: 'Memoria', opciones: ['Tabla entera', 'Solo dos casillas'], hace: tabla }, 'din-casas': { nombre: 'Casas sin vecinas', hace: () => casas(CASAS).laminas },
  'din-escalera': { nombre: 'Maneras de subir', etiqueta: 'Saltos', opciones: ['1 o 2', '1, 2 o 3', '1 o 4'], hace: (o) => escalera(8, o.match(/\d/g)!.map(Number)).laminas }, 'din-cuadricula': { nombre: 'Casilla a casilla', etiqueta: 'Pregunta', opciones: ['Cuántos caminos', 'El más barato'], hace: (o) => cuadricula(o === 'Cuántos caminos').laminas }, 'din-vuelta': { nombre: 'Volver sobre los pasos', hace: () => vuelta().laminas },
};
