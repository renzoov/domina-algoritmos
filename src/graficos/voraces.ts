// Gráficos de la sección 44: algoritmos voraces.
import { arbol, fila, operacion, type Estado, type T } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rejilla } from './red.ts';

/* 44.1 */
const MONTE = [5, 9, 4, 1, 2, 3, 20];
export function camino(voraz: boolean): number[] { const m = (i: number): number => (i >= 7 ? 0 : MONTE[i] + Math.max(m(2 * i + 1), m(2 * i + 2))), r = [0]; while (2 * r.at(-1)! + 2 < 7) { const a = 2 * r.at(-1)! + 1; r.push(voraz ? (MONTE[a] >= MONTE[a + 1] ? a : a + 1) : m(a) >= m(a + 1) ? a : a + 1); } return r; }
function bajar(o: string): Lamina[] {
  const nodo = (i: number): T => ({ v: MONTE[i], id: i, h: i < 3 ? [nodo(2 * i + 1), nodo(2 * i + 2)] : [null, null] }), r = camino(o === 'Lo mejor de cada paso'), l: Lamina[] = [{ html: arbol(nodo(0)), frase: 'Se baja desde arriba hasta el final, recogiendo monedas. ¿Por dónde?' }];
  for (let k = 1; k <= r.length; k++) { const s = r.slice(0, k).reduce((a, i) => a + MONTE[i], 0), x = r[k - 1]; l.push({ html: operacion(`monedas ${s}`) + arbol(nodo(0), { e: (v): Estado => (v === x ? 'actual' : r.slice(0, k).includes(Number(v)) ? 'encontrado' : '') }), frase: k === 1 ? 'Se empieza con 5.' : o === 'Lo mejor de cada paso' ? (k < 3 ? `Entre ${MONTE[1]} y ${MONTE[2]}, el mayor es el 9. Se va por ahí.` : `Ahora solo quedan el 1 y el 2. Total: ${s}. El 20 estaba al otro lado.`) : k < 3 ? 'Se coge el 4, que era el peor de los dos.' : `Y debajo está el 20. Total: ${s}.` }); }
  return l;
}
/* líneas de tiempo */
type I = [number, number];
function tiempo(xs: I[], e: (i: number) => string, max: number, corta?: number): string {
  const X = (t: number) => 10 + (t * 410) / max, C: Record<string, string> = { si: LIMA, no: '#2c2042', hoy: AMARILLO, une: '#00e676' };
  return svg(`0 0 430 ${xs.length * 27 + 26}`, (corta === undefined ? '' : `<path d="M${X(corta)} 0V${xs.length * 27 + 4}" stroke="${CELESTE}" stroke-width="2" stroke-dasharray="5 4"/>`) + xs.map(([a, b], i) => { const k = e(i); return `<rect x="${X(a)}" y="${i * 27 + 3}" width="${X(b) - X(a)}" height="22" fill="${C[k] ?? '#1f1433'}" stroke="${VIOLETA}" stroke-width="2"/><text x="${(X(a) + X(b)) / 2}" y="${i * 27 + 14.5}" font-size="12" fill="${C[k] && k !== 'no' ? '#0b0712' : k === 'no' ? '#8f80ad' : '#fff'}">${a}-${b}</text>`; }).join('') + Array.from({ length: max / 2 + 1 }, (_, k) => `<text x="${X(k * 2)}" y="${xs.length * 27 + 16}" font-size="12" fill="${CELESTE}">${k * 2}</text>`).join(''), 'mapa');
}
export const CHARLAS: I[] = [[0, 6], [1, 4], [4, 8], [7, 9], [5, 11], [8, 12]];
export function elige(o: string): { si: number[]; laminas: Lamina[] } {
  const por: Record<string, (x: I) => number> = { 'La que antes acaba': (x) => x[1], 'La que antes empieza': (x) => x[0], 'La más corta': (x) => x[1] - x[0] }, orden = CHARLAS.map((_, i) => i).sort((a, b) => por[o](CHARLAS[a]) - por[o](CHARLAS[b]) || a - b), si: number[] = [], no: number[] = [], l: Lamina[] = [{ html: tiempo(CHARLAS, () => '', 12), frase: 'Seis charlas y una sola persona. ¿A cuántas puede ir enteras?' }];
  for (const i of orden) { const [a, b] = CHARLAS[i], ch = si.find((j) => a < CHARLAS[j][1] && CHARLAS[j][0] < b); (ch === undefined ? si : no).push(i); l.push({ html: tiempo(CHARLAS, (j) => (si.includes(j) ? 'si' : no.includes(j) ? 'no' : ''), 12), frase: ch === undefined ? `${a}-${b}: no choca con ninguna. Se elige.` : `${a}-${b}: choca con ${CHARLAS[ch].join('-')}. Fuera.` }); }
  l.at(-1)!.frase += ` Total: ${si.length}.${si.length === 3 ? ' No se puede ir a más.' : ' Pero se podía ir a 3.'}`; return { si, laminas: l };
}
/* 44.3 */
export function monedas(ms: number[], total: number): number[] { const r: number[] = []; for (const m of ms) while (total >= m) { r.push(m); total -= m; } return r; }
function cambio(o: string): Lamina[] {
  const [ms, total, mejor] = ({ '88 con 50, 20, 10, 5, 2 y 1': [[50, 20, 10, 5, 2, 1], 88, ''], '6 con 4, 3 y 1': [[4, 3, 1], 6, '3 y 3'], '30 con 25, 10 y 1': [[25, 10, 1], 30, '10, 10 y 10'] } as Record<string, [number[], number, string]>)[o], r = monedas(ms, total); let f = total; const l: Lamina[] = [{ html: operacion(`faltan ${f}`) + fila('monedas que hay', ms) + fila('devueltas', []), frase: 'Siempre la moneda más grande que quepa.' }];
  r.forEach((m, k) => { f -= m; l.push({ html: operacion(`faltan ${f}`) + fila('monedas que hay', ms, (i) => (ms[i] === m ? 'actual' : ms[i] > f ? 'fuera' : '')) + fila('devueltas', r.slice(0, k + 1), (i) => (i === k ? 'actual' : 'encontrado')), frase: k === r.length - 1 ? `${r.length} monedas. ${mejor ? `Pero bastaban ${mejor === '3 y 3' ? 'dos' : 'tres'}: ${mejor}.` : 'No se puede con menos.'}` : `Una de ${m}. Faltan ${f}.` }); }); return l;
}
/* 44.4 */
export const SACOS: [string, number, number][] = [['té', 40, 2], ['café', 60, 4], ['cacao', 50, 5], ['arroz', 18, 6]];
export function llena(partir: boolean): { total: number; laminas: Lamina[] } {
  let q = 10, t = 0; const lleva: number[] = [], tab = (k: number) => rejilla(SACOS.map(([, v, p], i) => [v, p, v / p, i <= k ? `${lleva[i]} kg` : '']), (f) => (f === k ? 'actual' : f < k ? (lleva[f] ? 'encontrado' : 'fuera') : ''), { cab: ['valor', 'kilos', 'por kilo', 'llevas'], lado: SACOS.map((s) => s[0]), w: 88, h: 32 }), l: Lamina[] = [{ html: operacion('caben 10 kg') + tab(-1), frase: 'Ordenados por lo que vale cada kilo.' }];
  SACOS.forEach(([n, v, p], i) => { const c = partir ? Math.min(p, q) : p <= q ? p : 0; lleva.push(c); q -= c; t += (v * c) / p; l.push({ html: operacion(`caben ${q} kg · valor ${t}`) + tab(i), frase: c === p ? `${n[0].toUpperCase() + n.slice(1)}: cabe entero.` : c ? `Del ${n} solo caben ${c} de ${p} kilos: ${(v * c) / p}. La mochila está llena, con valor ${t}.` : partir ? 'Ya no cabe nada más.' : `${n[0].toUpperCase() + n.slice(1)}: no cabe, y no se puede partir.` }); });
  if (!partir) l.push({ html: operacion('valor 110') + rejilla([['café', 60, 4], ['cacao', 50, 5]], () => 'encontrado', { cab: ['', 'valor', 'kilos'], w: 100, h: 32 }), frase: `Se quedó en ${t}. Pero café y cacao pesan 9 y valen 110. Sin partir, lo voraz falla.` }); return { total: t, laminas: l };
}
/* 44.5 */
export const LETRAS: Record<string, number> = { a: 45, b: 13, c: 12, d: 16, e: 9, f: 5 };
export function huffman(fr: Record<string, number>): { codigo: Record<string, string>; laminas: Lamina[] } {
  let id = 0, g = Object.entries(fr).map(([x, n]) => ({ n, t: { v: `${x} ${n}`, id: id++, h: [] } as T, xs: [x] })).sort((a, b) => a.n - b.n); const codigo: Record<string, string> = Object.fromEntries(Object.keys(fr).map((x) => [x, ''])), l: Lamina[] = [{ html: fila('grupos', g.map((x) => `${x.xs.join('')} ${x.n}`)), frase: 'Cuántas veces sale cada letra, de menos a más.' }];
  while (g.length > 1) { const [a, b] = g; for (const x of a.xs) codigo[x] = '0' + codigo[x]; for (const x of b.xs) codigo[x] = '1' + codigo[x]; const c = { n: a.n + b.n, t: { v: String(a.n + b.n), id: id++, h: [a.t, b.t] } as T, xs: [...a.xs, ...b.xs] }; g = [...g.slice(2), c].sort((x, y) => x.n - y.n); l.push({ html: arbol(c.t, { paso: 48, ancho: 62, arista: (h) => (c.t.h!.some((z) => z!.id === h) ? AMARILLO : '') }) + fila('grupos que quedan', g.map((x) => `${x.xs.join('')} ${x.n}`), (i) => (g[i] === c ? 'actual' : '')), frase: `Se juntan los dos más pequeños: ${a.n} + ${b.n} = ${c.n}.` }); }
  l.push({ html: rejilla(Object.entries(fr).map(([x, n]) => [x, n, codigo[x], n * codigo[x].length]), () => 'encontrado', { cab: ['letra', 'veces', 'código', 'bits'], w: 88, h: 28 }), frase: `Izquierda es 0, derecha es 1. En total, ${Object.entries(fr).reduce((s, [x, n]) => s + n * codigo[x].length, 0)} bits. Con 3 por letra serían 300.` }); return { codigo, laminas: l };
}
/* 44.6 */
export const RATOS: I[] = [[1, 3], [2, 6], [4, 5], [8, 10], [9, 12], [14, 16]];
export function une(): { r: I[]; laminas: Lamina[] } {
  const r: I[] = [], l: Lamina[] = [{ html: tiempo(RATOS, () => '', 16), frase: 'Ratos ocupados, ordenados por su inicio. ¿Cuándo está ocupada la sala, en total?' }];
  RATOS.forEach(([a, b], i) => { const u = r.at(-1); let f = `${a}-${b} empieza después de todo lo anterior. Es un rato nuevo.`; if (u && a <= u[1]) { f = b > u[1] ? `${a}-${b} empieza antes del ${u[1]}: se pegan, y ahora llega al ${b}.` : `${a}-${b} cabe dentro de ${u.join('-')}. No cambia nada.`; u[1] = Math.max(u[1], b); } else r.push([a, b]); l.push({ html: tiempo(RATOS, (j) => (j === i ? 'hoy' : j < i ? 'no' : ''), 16, a) + tiempo(r.map((x) => [...x] as I), () => 'une', 16), frase: f }); }); return { r, laminas: l };
}
/* 44.7 */
export const espera = (xs: number[]) => xs.reduce((s, x, i) => s + x * (xs.length - 1 - i), 0);
function intercambio(): Lamina[] {
  const X = 27, pinta = (xs: number[], hoy: number[] = []) => { let t = 0; return svg('0 0 430 76', xs.map((x, i) => { const y = t; t += x; return `<rect x="${50 + y * X}" y="6" width="${x * X - 3}" height="38" fill="${hoy.includes(i) ? AMARILLO : '#1f1433'}" stroke="${VIOLETA}" stroke-width="2"/><text x="${50 + (y + x / 2) * X}" y="25" font-size="15" fill="${hoy.includes(i) ? '#0b0712' : '#fff'}">${x}</text><text x="${50 + y * X}" y="60" font-size="13" fill="${CELESTE}">${y}</text>`; }).join(''), 'mapa'); }, l: Lamina[] = [], xs = [6, 1, 4, 2];
  l.push({ html: operacion(`espera ${espera(xs)}`) + pinta(xs), frase: 'Cuatro personas en una caja. Dentro, los minutos de cada una. Debajo, lo que espera.' });
  for (let c = true; c; ) { c = false; for (let i = 0; i + 1 < xs.length; i++) if (xs[i] > xs[i + 1]) { l.push({ html: operacion(`espera ${espera(xs)}`) + pinta(xs, [i, i + 1]), frase: `${xs[i]} va delante de ${xs[i + 1]}, y es más largo. Se intercambian.` }); const d = xs[i] - xs[i + 1]; [xs[i], xs[i + 1]] = [xs[i + 1], xs[i]]; l.push({ html: operacion(`espera ${espera(xs)}`) + pinta(xs, [i, i + 1]), frase: `Uno espera ${xs[i]} más y el otro ${xs[i + 1]} menos. En total, ${d} menos. Los demás, igual.` }); c = true; } }
  l.push({ html: operacion(`espera ${espera(xs)}`) + pinta(xs), frase: `Ya no hay ningún intercambio que mejore: es ${lista(xs)}, del más corto al más largo.` }); return l;
}
export const voraces: Record<string, Dibujo> = {
  'vor-bajar': { nombre: 'Elegir en cada paso', etiqueta: 'Manera', opciones: ['Lo mejor de cada paso', 'Mirando hasta el final'], hace: bajar }, 'vor-charlas': { nombre: 'A cuántas charlas ir', etiqueta: 'Se elige', opciones: ['La que antes acaba', 'La que antes empieza', 'La más corta'], hace: (o) => elige(o).laminas },
  'vor-monedas': { nombre: 'Dar el cambio', etiqueta: 'Caso', opciones: ['88 con 50, 20, 10, 5, 2 y 1', '6 con 4, 3 y 1', '30 con 25, 10 y 1'], hace: cambio }, 'vor-mochila': { nombre: 'Llenar la mochila', etiqueta: 'Los sacos', opciones: ['Se pueden partir', 'No se pueden partir'], hace: (o) => llena(o === 'Se pueden partir').laminas },
  'vor-huffman': { nombre: 'Construir los códigos', hace: () => huffman(LETRAS).laminas }, 'vor-unir': { nombre: 'Unir ratos', hace: () => une().laminas }, 'vor-cambia': { nombre: 'Intercambiar y comparar', hace: intercambio },
};
