// Gráficos de la sección 65: patrones de programación dinámica. Todas las tablas se llenan de verdad.
import { fila, hilera, operacion, type Estado } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rejilla, rotulo } from './red.ts';

type C = [number, number];
const es = ([a, b]: C, f: number, c: number) => a === f && b === c;

/* 65.1 */
export function palabras(t: string, ps: string[]): { queda: string | null; laminas: Lamina[] } {
  const d: number[] = [0], l: Lamina[] = [], n = t.length, foto = (frase: string, hoy = -1, tramo: C = [0, 0], cab = '') => l.push({ html: rotulo(cab || 'el texto') + hilera([...t], (i) => (i >= tramo[0] && i < tramo[1] ? 'aviso' : '')) + rotulo('¿se pueden separar las primeras…?') + rejilla([Array.from({ length: n + 1 }, (_, i) => (d[i] === undefined ? '' : d[i] < 0 ? 'no' : 'sí'))], (_, i): Estado => (i === hoy ? 'actual' : d[i] === undefined ? '' : d[i] < 0 ? 'fuera' : 'encontrado'), { cab: Array.from({ length: n + 1 }, (_, i) => i), w: 46, h: 34 }), frase });
  foto(`Palabras: ${lista(ps)}. Con 0 letras no hay nada que separar: sí.`, 0);
  for (let i = 1; i <= n; i++) { d[i] = -1; for (let j = 0; j < i; j++) if (d[j] >= 0 && ps.includes(t.slice(j, i))) { d[i] = j; break; } foto(d[i] < 0 ? `${i === 1 ? 'La primera letra' : `Las ${i} primeras`}: ninguna palabra acaba aquí y deja detrás algo que se pueda separar.` : `Las ${i} primeras: «${t.slice(d[i], i)}» acaba aquí${d[i] ? `, y las ${d[i]} de antes se podían separar` : ' y empieza al principio'}. Sí.`, i, d[i] < 0 ? [0, 0] : [d[i], i]); }
  if (d[n] < 0) return { queda: null, laminas: l }; const s: string[] = []; for (let i = n; i > 0; i = d[i]) s.unshift(t.slice(d[i], i)); l.push({ html: fila('de atrás hacia delante', s, () => 'encontrado'), frase: `Volviendo desde el final: ${s.join(' ')}.` }); return { queda: s.join(' '), laminas: l };
}
/* 65.2 */
export function mochilas(xs: number[], meta: number, o: string): { r: number; laminas: Lamina[] } {
  const d = [1, ...Array(meta).fill(0)], l: Lamina[] = [], cab = d.map((_, i) => i), foto = (frase: string, hoy = -1, mira: number[] = []) => { const z = [...d]; l.push({ html: rotulo('formas de sumar…') + rejilla([z], (_, i): Estado => (i === hoy ? 'actual' : mira.includes(i) ? 'celeste' : ''), { cab, w: 58, h: 42 }), frase }); };
  foto(`Los números ${lista(xs.map(String))}. Hay 1 forma de sumar 0: no usar ninguno.`, 0);
  if (o === 'Contando el orden') for (let s = 1; s <= meta; s++) { const m = xs.filter((x) => x <= s); d[s] = m.reduce((a, x) => a + d[s - x], 0); foto(`Suma ${s}. El último pudo ser ${lista(m.map(String)).replace(' y ', ' o ')}: ${m.map((x) => d[s - x]).join(' + ')} = ${d[s]}.`, s, m.map((x) => s - x)); }
  else for (const x of xs) { const rev = o === 'Una vez cada uno', ss = cab.filter((s) => s >= x); if (rev) ss.reverse(); for (const s of ss) { const a = d[s]; d[s] += d[s - x]; foto(`Con el ${x}${rev ? ', de derecha a izquierda' : ', de izquierda a derecha'}. Suma ${s}: ${a} sin él + ${d[s - x]} con él = ${d[s]}.`, s, [s - x]); } }
  foto(`Formas de sumar ${meta}: ${d[meta]}.`, meta); return { r: d[meta], laminas: l };
}
/* 65.3 */
export type Caja = [number, number];
export function cajas(ms: Caja[]): { r: number; laminas: Lamina[] } {
  const o = [...ms].sort((a, b) => a[0] - b[0] || b[1] - a[1]), fin: number[] = [], l: Lamina[] = [], tabla = (hoy: number) => rejilla([o.map((m) => m[0]), o.map((m) => m[1])], (f, c): Estado => (c === hoy ? (f ? 'actual' : 'aviso') : c < hoy ? 'fuera' : ''), { lado: ['ancho', 'alto'], w: 54, h: 36 });
  l.push({ html: hilera(ms.map((m) => m.join('×')), () => ''), frase: 'Ancho × alto. Una cabe en otra si es menor en las dos medidas.' }); l.push({ html: tabla(-1), frase: 'Ordenadas por ancho. Con el mismo ancho, la más alta va antes. Ahora solo hay que mirar los altos.' });
  o.forEach(([, a], i) => { let k = fin.findIndex((x) => x >= a); if (k < 0) k = fin.length; const v = fin[k]; fin[k] = a; l.push({ html: tabla(i) + fila('mejor final para filas de 1, 2, 3…', fin, (j) => (j === k ? 'actual' : 'encontrado')), frase: v === undefined ? (k ? `Alto ${a}: mayor que ${fin[k - 1]}. Alarga: ya hay una fila de ${k + 1}.` : `Alto ${a}: empieza la primera fila.`) : v === a ? `Alto ${a}: no mejora nada.` : `Alto ${a}: sustituye al ${v}. Una fila de ${k + 1} puede acabar en algo más bajo.` }); });
  l.push({ html: tabla(-1) + fila('mejor final para filas de 1, 2, 3…', fin, () => 'encontrado'), frase: `Hay ${fin.length} finales: la fila más larga tiene ${fin.length} cajas.` }); return { r: fin.length, laminas: l };
}
/* 65.4 */
export function calabozo(m: number[][]): { r: number; laminas: Lamina[] } {
  const A = m.length, B = m[0].length, d: (number | '')[][] = m.map((x) => x.map(() => '')), l: Lamina[] = [], v = (f: number, c: number) => (f < A && c < B ? Number(d[f][c]) : Infinity);
  const foto = (frase: string, hoy: C = [-1, -1], mira: C[] = []) => l.push({ html: rotulo('las salas') + rejilla(m, (f, c): Estado => (es(hoy, f, c) ? 'actual' : m[f][c] < 0 ? '' : 'celeste'), { w: 58, h: 32 }) + rotulo('vida con la que hay que entrar') + rejilla(d.map((x) => [...x]), (f, c): Estado => (es(hoy, f, c) ? 'actual' : mira.some((p) => es(p, f, c)) ? 'aviso' : ''), { w: 58, h: 32 }), frase }); foto('Los negativos quitan vida; los positivos la dan. Se empieza por la salida, abajo a la derecha.');
  for (let f = A - 1; f >= 0; f--) for (let c = B - 1; c >= 0; c--) { const u = f === A - 1 && c === B - 1, p = u ? 1 : Math.min(v(f + 1, c), v(f, c + 1)), k = p - m[f][c]; d[f][c] = Math.max(1, k); const de: C = v(f + 1, c) === p ? [f + 1, c] : [f, c + 1]; foto(`Hay que salir de aquí con ${p}${u ? '' : ', lo que pide la mejor de las siguientes'}. La sala ${m[f][c] < 0 ? `quita ${-m[f][c]}` : `da ${m[f][c]}`}: ${k < 1 ? `bastaría con ${k}, pero nunca se puede entrar con menos de 1` : `entrar con ${k}`}.`, [f, c], u ? [] : [de]); }
  foto(`Para empezar hacen falta ${d[0][0]} puntos de vida.`, [0, 0]); return { r: Number(d[0][0]), laminas: l };
}
/* 65.5 */
export function formas(a: string, b: string): { r: number; laminas: Lamina[] } {
  const t: (number | '')[][] = Array.from({ length: a.length + 1 }, (_, f) => Array.from({ length: b.length + 1 }, (_, c) => (c === 0 ? 1 : f === 0 ? 0 : ''))), l: Lamina[] = [];
  const foto = (frase: string, f0 = -1, mira: C[] = []) => l.push({ html: rejilla(t.map((x) => [...x]), (f, c): Estado => (f === f0 && c > 0 ? 'actual' : mira.some((p) => es(p, f, c)) ? 'celeste' : ''), { cab: ['∅', ...b], lado: ['∅', ...a], w: 52, h: 30 }), frase }); foto('Cada fila añade una letra del texto largo. El vacío siempre se lee de 1 forma: tachándolo todo.');
  for (let f = 1; f <= a.length; f++) { const usan: number[] = []; for (let c = 1; c <= b.length; c++) { const s = a[f - 1] === b[c - 1]; t[f][c] = Number(t[f - 1][c]) + (s ? Number(t[f - 1][c - 1]) : 0); if (s) usan.push(c); } foto(usan.length ? `Llega «${a[f - 1]}». ${usan.length === 1 ? 'En la columna' : 'En las columnas'} con esa letra: lo de arriba más lo de arriba a la izquierda. ${usan.map((c) => `${t[f - 1][c]} + ${t[f - 1][c - 1]} = ${t[f][c]}`).join(' y ')}.` : `Llega «${a[f - 1]}»: no está en «${b}». Todo se copia de arriba.`, f, usan.flatMap((c): C[] => [[f - 1, c], [f - 1, c - 1]])); }
  const r = Number(t[a.length][b.length]); l.push({ html: rejilla(t, (f, c): Estado => (f === a.length && c === b.length ? 'encontrado' : ''), { cab: ['∅', ...b], lado: ['∅', ...a], w: 52, h: 30 }), frase: `«${b}» se lee de ${r} formas dentro de «${a}».` }); return { r, laminas: l };
}
/* 65.6 */
export function acciones(ps: number[], descanso: boolean): { r: number; laminas: Lamina[] } {
  let t = -Infinity, v = -Infinity, i = 0; const T: (number | string)[][] = [[], [], []], l: Lamina[] = [], n = (x: number) => (Number.isFinite(x) ? x : '—'), foto = (frase: string, hoy: number) => { const z = [ps, ...T].map((x) => ps.map((_, k) => x[k] ?? '')); l.push({ html: rejilla(z, (f, c): Estado => (c === hoy ? (f ? 'actual' : 'aviso') : f === 0 ? 'celeste' : ''), { cab: ps.map((_, k) => `día ${k + 1}`), lado: ['precio', 'tengo', 'vendo hoy', 'libre'], w: 48, h: 34 }), frase }); };
  foto(`Tres situaciones posibles al acabar el día. ${descanso ? 'Tras vender, hay que descansar un día.' : 'Se puede comprar el mismo día que se vende.'}`, -1);
  ps.forEach((p, k) => { const base = descanso ? i : Math.max(i, v), nt = Math.max(t, base - p), nv = t + p, ni = Math.max(i, v), compra = base - p > t; t = nt; v = nv; i = ni; T[0][k] = n(t); T[1][k] = n(v); T[2][k] = n(i); foto(`Precio ${p}. ${compra ? `Mejor comprar hoy: ${base} − ${p} = ${t}.` : `Mejor seguir con la que tenía: ${t}.`} ${Number.isFinite(v) ? `Si vendo hoy, quedo con ${v}.` : 'Hoy no puedo vender: no tenía ninguna.'} Sin nada: ${i}.`, k); });
  const r = Math.max(v, i); foto(`El último día no conviene tener la acción. El mejor de los otros dos: ${r}.`, -1); return { r, laminas: l };
}
/* Reto */
export function coge(xs: number[]): { r: number; laminas: Lamina[] } {
  const M = Math.max(...xs), s = Array.from({ length: M + 1 }, (_, v) => v * xs.filter((x) => x === v).length), l: Lamina[] = [{ html: hilera(xs, () => ''), frase: 'Coger un 3 da 3 puntos, pero borra todos los 2 y los 4.' }, { html: hilera(xs, () => 'fuera') + rejilla([s], () => 'celeste', { cab: s.map((_, i) => i), lado: ['puntos'], w: 54, h: 38 }), frase: 'Si coges un 3, coges todos los 3: ya no pierdes nada más. Así que cada número vale su suma.' }];
  l.push({ html: rejilla([s], (_, i): Estado => (i === 3 ? 'actual' : i === 2 || i === 4 ? 'otro' : ''), { cab: s.map((_, i) => i), lado: ['puntos'], w: 54, h: 38 }) + operacion('no puedes coger dos seguidas'), frase: '¿Te suena? Una fila de casillas con premio, y no se pueden coger dos vecinas.' }); let a = 0, b = 0; for (let v = 1; v <= M; v++) [a, b] = [b, Math.max(b, a + s[v])]; return { r: b, laminas: l };
}
const DE = [[-1, -4, 2], [-3, -2, 5], [4, -6, -1]];
export const SALAS = DE;
export const pdin: Record<string, Dibujo> = {
  'pdi-palabras': { nombre: 'Separar en palabras', hace: () => palabras('panaltos', ['pan', 'panal', 'al', 'altos']).laminas },
  'pdi-mochilas': { nombre: 'Tres mochilas', etiqueta: 'Cada número', opciones: ['Una vez cada uno', 'Sin límite', 'Contando el orden'], hace: (o) => mochilas([1, 2, 3], 4, o).laminas },
  'pdi-cajas': { nombre: 'Cajas dentro de cajas', hace: () => cajas([[5, 4], [6, 4], [6, 7], [2, 3], [4, 8]]).laminas },
  'pdi-calabozo': { nombre: 'El calabozo', hace: () => calabozo(DE).laminas },
  'pdi-formas': { nombre: 'De cuántas formas se lee', hace: () => formas('casasa', 'casa').laminas },
  'pdi-acciones': { nombre: 'Comprar y vender', etiqueta: 'Regla', opciones: ['Con un día de descanso', 'Sin descanso'], hace: (o) => acciones([3, 5, 1, 4, 6, 2, 7], o !== 'Sin descanso').laminas },
  'pdi-coge': { nombre: 'Coge y pierde', hace: () => coge([2, 2, 3, 3, 3, 4]).laminas },
};
