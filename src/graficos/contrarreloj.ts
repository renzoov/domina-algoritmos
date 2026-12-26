// Gráficos de la sección 73: programación competitiva.
import { hilera, operacion, type Estado } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { rejilla, rotulo } from './red.ts';

const fila = (n: string, xs: (string | number)[], e: (i: number) => Estado = () => '') => rotulo(n) + hilera(xs, e, () => ''), miles = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');

/* 73.1 */
const NUM = [3, 1, 4, 1, 5, 9, 2, 6];
export function veredicto(modo: string): Lamina[] {
  const enun = rotulo('El problema') + rejilla([['Cuenta las parejas que suman un múltiplo de 5'], ['n hasta 200.000 · 1 segundo']], (f) => (f ? 'aviso' : ''), { w: 400, h: 34 }), l: Lamina[] = [{ html: enun + fila('Ejemplo', NUM), frase: 'Un enunciado, unos límites y un ejemplo. La respuesta aquí es 7.' }];
  const casos = [8, 100, 5000, 200000], dibuja = (hasta: number, v: (n: number) => [string, Estado, string]) => rejilla(casos.map((n, i) => (i <= hasta ? [i + 1, miles(n), v(n)[2], v(n)[0]] : [i + 1, miles(n), '', ''])), (f, c) => (c === 3 && f <= hasta ? v(casos[f])[1] : f > hasta ? 'fuera' : ''), { cab: ['prueba', 'n', 'operaciones', 'veredicto'], w: 118, h: 36 });
  const lento = (n: number): [string, Estado, string] => { const o = (n * (n - 1)) / 2; return [o <= 1e8 ? 'bien' : 'tiempo', o <= 1e8 ? 'encontrado' : 'otro', o > 1e9 ? '20.000 mill.' : miles(o)]; }, rapido = (n: number): [string, Estado, string] => ['bien', 'encontrado', miles(n)], v = modo === 'Todas las parejas' ? lento : rapido;
  casos.forEach((n, i) => l.push({ html: dibuja(i, v), frase: v(n)[1] === 'otro' ? `Veinte mil millones de parejas en un segundo: imposible. Límite de tiempo superado.` : i === 3 ? 'Una sola pasada. Todas las pruebas bien: aceptado.' : `Prueba ${i + 1}: ${v(n)[2]} operaciones. Bien.` })); return l;
}
/* 73.2 */
const ENV: [string, string, number, boolean][] = [['Lima', 'A', 10, false], ['Quito', 'A', 25, true], ['Lima', 'A', 30, true], ['Cusco', 'B', 40, false], ['Lima', 'B', 55, true], ['Quito', 'B', 70, true]];
export function tabla(): { orden: [string, number, number][]; laminas: Lamina[] } {
  const eq: Record<string, { r: Record<string, string>; ok: number; t: number; f: Record<string, number> }> = {}; for (const e of ['Lima', 'Quito', 'Cusco']) eq[e] = { r: {}, ok: 0, t: 0, f: {} };
  const orden = () => Object.keys(eq).sort((a, b) => eq[b].ok - eq[a].ok || eq[a].t - eq[b].t || (a < b ? -1 : 1)), pinta = (q = '') => { const o = orden(); return rejilla(o.map((e) => [e, eq[e].ok, eq[e].t, eq[e].r.A ?? '', eq[e].r.B ?? '']), (f, c) => { const x = c > 2 ? eq[o[f]].r[c === 3 ? 'A' : 'B'] : ''; return x ? (x[0] === '-' ? 'otro' : 'encontrado') : c === 0 && o[f] === q ? 'actual' : ''; }, { cab: ['equipo', 'resueltos', 'castigo', 'A', 'B'], w: 92, h: 36 }); }, l: Lamina[] = [{ html: pinta(), frase: 'Tres equipos, dos problemas. Gana quien resuelve más. Si empatan, quien tiene menos castigo.' }];
  for (const [e, p, t, ok] of ENV) { const q = eq[e]; let s; if (ok) { const extra = 20 * (q.f[p] ?? 0); q.ok++; q.t += t + extra; q.r[p] = `${t}${extra ? '+' + extra : ''}`; s = `Minuto ${t}: ${e} resuelve ${p}.${extra ? ` Suma ${t}, más ${extra} por el fallo de antes.` : ` Suma ${t}.`}`; } else { q.f[p] = (q.f[p] ?? 0) + 1; q.r[p] = `-${q.f[p]}`; s = `Minuto ${t}: ${e} falla ${p}. De momento no pasa nada: solo castiga si al final lo resuelve.`; } l.push({ html: pinta(e), frase: s }); }
  const o = orden(); l.push({ html: pinta(), frase: `Lima y Quito empatan a ${eq.Lima.ok}. Quito gana por ${eq.Quito.t} contra ${eq.Lima.t}.` }); return { orden: o.map((e) => [e, eq[e].ok, eq[e].t]), laminas: l };
}
/* 73.3 */
const CL: [string, (n: number) => number][] = [['n!', (n) => { let f = 1; for (let i = 2; i <= n && f < 1e30; i++) f *= i; return f; }], ['2ⁿ', (n) => (n > 90 ? 1e30 : 2 ** n)], ['n³', (n) => n ** 3], ['n²', (n) => n ** 2], ['n log n', (n) => n * Math.log2(n)], ['n', (n) => n], ['log n', (n) => Math.log2(n)]], TAM = [10, 20, 300, 5000, 100000, 10000000, 1000000000];
export function limites(): { elige: string[]; laminas: Lamina[] } {
  const elige = TAM.map((n) => CL.find(([, f]) => f(n) <= 1e8)![0]), t = (hasta: number) => rejilla(TAM.map((n) => CL.map(([, f]) => (f(n) <= 1e8 ? 'sí' : 'no'))), (f, c) => (f > hasta ? 'fuera' : CL[c][0] === elige[f] ? (f === hasta ? 'actual' : 'encontrado') : CL[c][1](TAM[f]) <= 1e8 ? 'celeste' : 'fuera'), { cab: CL.map((x) => x[0]), lado: ['10', '20', '300', '5 mil', '100 mil', '10 mill.', 'mil mill.'], w: 52, h: 34 });
  return { elige, laminas: [{ html: t(-1), frase: 'Cada fila, un tamaño. Cada columna, una complejidad. ¿Cabe en cien millones de operaciones?' }, ...TAM.map((n, i) => ({ html: t(i), frase: `Con n = ${miles(n)}, lo más lento que cabe es ${elige[i]}.${n === 100000 ? ' El límite más típico de todos.' : ''}` }))] };
}
/* 73.4 */
export function lectura(): { sale: number[]; laminas: Lamina[] } {
  const d = [2, 3, 4, 9, 2, 5, 1, 1, 1, 5, 1], sale: number[] = [], l: Lamina[] = [{ html: rejilla([['2'], ['3'], ['4 9 2'], ['5'], ['1 1 1 5 1']], () => '', { w: 160, h: 30 }), frase: 'Así llega la entrada: dos casos, y de cada uno, cuántos números trae y los números.' }, { html: fila('Los datos', d), frase: 'Léelo todo de golpe y pártelo por espacios. Las líneas ya no importan.' }]; let p = 1;
  const pon = (e: (i: number) => Estado, f: string) => l.push({ html: fila('Los datos', d, e) + fila('Para escribir', sale.length ? sale : ['—'], () => (sale.length ? 'encontrado' : 'fuera')), frase: f }); pon((i) => (i === 0 ? 'actual' : ''), 'El primero dice cuántos casos hay: 2.');
  for (let c = 0; c < d[0]; c++) { const n = d[p], a = p + 1; pon((i) => (i === p ? 'actual' : i > p && i <= p + n ? 'celeste' : i < p ? 'fuera' : ''), `Este dice cuántos vienen: ${n}. Son los siguientes ${n}.`); const xs = d.slice(a, a + n); sale.push(Math.max(...xs) - Math.min(...xs)); p = a + n; pon((i) => (i >= a && i < p ? 'encontrado' : i < a ? 'fuera' : ''), `${Math.max(...xs)} − ${Math.min(...xs)} = ${sale.at(-1)}. Se guarda; todavía no se escribe.`); }
  l.push({ html: fila('Se escribe todo junto', sale, () => 'encontrado'), frase: 'Al final, una sola escritura. Con cien mil casos, esto solo ya decide si llegas a tiempo.' }); return { sale, laminas: l };
}
/* 73.5 */
const lento = (xs: number[]) => { let m = -Infinity; xs.forEach((_, i) => { let s = 0; for (let j = i; j < xs.length; j++) m = Math.max(m, (s += xs[j])); }); return m; };
const casi = (xs: number[]) => { let m = 0, a = 0; for (const x of xs) { a = Math.max(a + x, 0); m = Math.max(m, a); } return m; };
const bien = (xs: number[]) => { let m = -Infinity, a = -Infinity; for (const x of xs) { a = Math.max(a, 0) + x; m = Math.max(m, a); } return m; };
export function compara(modo: string): Lamina[] {
  const f = modo === 'Con un fallo' ? casi : bien, l: Lamina[] = [{ html: rejilla([['lento', 'prueba todo', 'seguro'], ['rápido', 'una pasada', '¿bien?']], (i, c) => (c < 2 ? '' : i ? 'aviso' : 'encontrado'), { w: 120, h: 36 }), frase: 'Dos programas para lo mismo. El lento no se puede enviar, pero sabes que acierta: será el juez.' }], filas: (string | number)[][] = []; let s = 2026;
  for (const n of [1, 1, 1, 2, 3, 4]) { const xs = Array.from({ length: n }, () => (s = (s * 48271) % 2147483647) % 7 - 3), a = lento(xs), b = f(xs), ok = a === b; filas.push([xs.join(' '), a, b, ok ? 'igual' : 'distinto']); l.push({ html: rejilla(filas, (i, c) => (c === 3 ? (filas[i][3] === 'igual' ? 'encontrado' : 'otro') : i === filas.length - 1 ? 'actual' : ''), { cab: ['caso', 'lento', 'rápido', ''], w: 100, h: 34 }), frase: ok ? 'Un caso al azar, muy pequeño. Dan lo mismo: otro.' : `Con ${xs.join(', ')} no coinciden. Ya sabes qué falla: si todos son negativos, contesta 0.` }); if (!ok) break; }
  if (modo !== 'Con un fallo') l.push({ html: l.at(-1)!.html, frase: 'Mil casos más sin diferencias. No es una demostración, pero ya puedes enviarlo con calma.' }); return l;
}
/* 73.6 */
export function nivel(modo: string): Lamina[] {
  const base = modo === 'Un poco por encima' ? [1300, 1300, 1400, 1300, 1400] : modo === 'Muy fáciles' ? [800, 800, 800, 800, 800] : [2200, 2200, 2200, 2200, 2200], ok = modo === 'Un poco por encima' ? [true, false, true, true, false] : modo === 'Muy fáciles' ? [true, true, true, true, true] : [false, false, false, false, false]; let r = 1200; const filas: (string | number)[][] = [], l: Lamina[] = [{ html: operacion('nivel 1200'), frase: 'Empiezas con nivel 1200. ¿Qué problemas eliges?' }];
  base.forEach((d, i) => { const p = 1 / (1 + 10 ** ((d - r) / 400)), a = Math.round(r); r += 40 * (+ok[i] - p); filas.push([d, `${Math.round(p * 100)} %`, ok[i] ? 'sí' : 'no', Math.round(r) - a]); l.push({ html: rejilla(filas, (f, c) => (c === 2 ? (filas[f][2] === 'sí' ? 'encontrado' : 'otro') : f === i ? 'actual' : ''), { cab: ['problema', 'lo esperado', 'resuelto', 'cambio'], w: 104, h: 34 }) + operacion(`nivel ${Math.round(r)}`), frase: modo === 'Un poco por encima' ? (ok[i] ? 'Costó, pero salió. Lo que cuesta es lo que enseña.' : 'No salió. Se lee la solución, se entiende y se vuelve a escribir sin mirar.') : modo === 'Muy fáciles' ? 'Sale siempre. No sube, porque no demuestra nada nuevo.' : 'No sale, y ni siquiera sabes qué te faltaba.' }); }); return l;
}
export const contrarreloj: Record<string, Dibujo> = {
  'con-veredicto': { nombre: 'Un problema y su veredicto', etiqueta: 'Solución', opciones: ['Todas las parejas', 'Contar restos'], hace: (o) => veredicto(o) },
  'con-tabla': { nombre: 'La tabla de un concurso', hace: () => tabla().laminas },
  'con-limites': { nombre: 'Del límite a la complejidad', hace: () => limites().laminas },
  'con-lectura': { nombre: 'Leer todo de golpe', hace: () => lectura().laminas },
  'con-compara': { nombre: 'Lento contra rápido', etiqueta: 'El rápido', opciones: ['Con un fallo', 'Corregido'], hace: (o) => compara(o) },
  'con-nivel': { nombre: 'Elegir la dificultad', etiqueta: 'Problemas', opciones: ['Un poco por encima', 'Muy fáciles', 'Imposibles'], hace: (o) => nivel(o) },
};
