// Gráficos de la sección 69: algoritmos que usan el azar. La suerte sale siempre de la misma semilla, para poder comprobarla.
import { hilera, operacion, type Estado } from './arboles.ts';
import { LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rejilla, rotulo } from './red.ts';

/** Una fila con su nombre encima y todos los colores */
const fila = (nombre: string, xs: (string | number)[], e: (i: number) => Estado = () => '') => rotulo(nombre) + hilera(xs, e, () => '');
export const dado = (s = 2026) => () => (s = (s * 48271) % 2147483647);

/* 69.1 */
export function parte(alAzar: boolean): { cuenta: number; hondo: number; laminas: Lamina[] } {
  const xs = [1, 2, 3, 4, 5, 6, 7, 8], sig = dado(2026), fijos = new Set<number>(), l: Lamina[] = []; let cuenta = 0, hondo = 0;
  l.push({ html: hilera(xs), frase: 'Ocho números que ya están en orden. Es el caso más tonto… y el peor para quien elige siempre el último.' });
  const cola: [number, number, number][] = [[0, 7, 1]];
  while (cola.length) {
    const [a, b, h] = cola.shift()!; if (a > b) continue; hondo = Math.max(hondo, h); if (a === b) { fijos.add(a); continue; }
    const p = alAzar ? a + (sig() % (b - a + 1)) : b; cuenta += b - a;
    l.push({ html: hilera(xs, (i) => (i === p ? 'actual' : fijos.has(i) ? 'encontrado' : i < a || i > b ? 'fuera' : i < p ? 'celeste' : 'otro')) + operacion(`${cuenta} comparaciones`), frase: `Nivel ${h}. Pivote ${xs[p]}: ${p - a} a la izquierda y ${b - p} a la derecha.${!alAzar ? ' Solo ha quitado uno.' : ''}` });
    fijos.add(p); cola.push([a, p - 1, h + 1], [p + 1, b, h + 1]);
  }
  l.push({ html: hilera(xs, () => 'encontrado') + operacion(`${cuenta} comparaciones · ${hondo} niveles`), frase: alAzar ? 'Los cortes no son perfectos, pero ninguna lista concreta los vuelve malos siempre.' : 'Todas contra todas. Con mil números serían 499.500 comparaciones.' });
  return { cuenta, hondo, laminas: l };
}
/* 69.2 */
export function suertes(justa: boolean): { veces: number[]; laminas: Lamina[] } {
  const veces: Record<string, number> = { 123: 0, 132: 0, 213: 0, 231: 0, 312: 0, 321: 0 }, todas: { js: number[]; sale: string }[] = [];
  const va = (xs: number[], js: number[]) => { const i = js.length; if (i === 3) { todas.push({ js, sale: xs.join('') }); return; } for (let j = justa ? i : 0; j < 3; j++) { const ys = [...xs]; [ys[i], ys[j]] = [ys[j], ys[i]]; va(ys, [...js, j]); } }; va([1, 2, 3], []);
  const k = Object.keys(veces), barras = (hoy = '') => svg('0 0 430 170', k.map((o, i) => `${Array.from({ length: veces[o] }, (_, h) => `<rect x="${30 + i * 64}" y="${126 - h * 24}" width="46" height="20" fill="${o === hoy && h === veces[o] - 1 ? LIMA : VIOLETA}"/>`).join('')}<text x="${53 + i * 64}" y="164" font-size="15" fill="${o === hoy ? LIMA : '#fff'}">${o}</text>`).join(''), 'mapa');
  const l: Lamina[] = [{ html: barras(), frase: `Tres cartas: seis órdenes posibles. Vamos a probar las ${todas.length} suertes que puede tener ${justa ? 'la baraja justa' : 'la baraja tramposa'}.` }];
  todas.forEach((t, i) => { veces[t.sale]++; if (justa || i < 3 || i % 6 === 5 || i === todas.length - 1) l.push({ html: barras(t.sale) + operacion(`suerte ${i + 1} de ${todas.length}`), frase: `Puestos ${lista(t.js.map((j) => j + 1))}: sale ${t.sale}.` }); });
  const v = Object.values(veces); l.push({ html: barras() + operacion(v.join(' · ')), frase: justa ? 'Una suerte para cada orden. Todos salen igual de veces: es justa.' : '27 suertes no se pueden repartir entre 6 órdenes por igual. Tres salen más que los otros.' }); return { veces: v, laminas: l };
}
/* 69.3 */
export function reservorio(): { sale: string[]; laminas: Lamina[] } {
  const xs = ['a', 'b', 'c', 'd', 'e', 'f', 'g'], sig = dado(2026), r: string[] = [], l: Lamina[] = [];
  const foto = (i: number, frase: string, k = -1, op = '') => l.push({ html: fila('Pasan', xs, (q) => (q === i ? 'actual' : q < i ? 'fuera' : '')) + fila('Se quedan', [0, 1].map((q) => r[q] ?? '·'), (q) => (q === k ? 'encontrado' : r[q] ? 'celeste' : '')) + (op ? operacion(op) : ''), frase });
  foto(-1, 'Pasan de uno en uno y no se sabe cuántos son. Hay que quedarse con dos.');
  xs.forEach((x, i) => { if (i < 2) { r.push(x); foto(i, `«${x}» entra: todavía hay sitio.`, i); return; } const j = sig() % (i + 1); if (j < 2) { const f = r[j]; r[j] = x; foto(i, `Un puesto al azar entre ${i + 1}: el ${j + 1}. Es uno de los dos: entra «${x}» y sale «${f}».`, j, `entra 2 de cada ${i + 1}`); } else foto(i, `Un puesto al azar entre ${i + 1}: el ${j + 1}. No es de los dos primeros: «${x}» pasa de largo.`, -1, `entra 2 de cada ${i + 1}`); });
  foto(xs.length, `Quedan ${lista(r.map((x) => `«${x}»`))}. Cada letra tenía 2 posibilidades de 7, llegara cuando llegara.`); return { sale: r, laminas: l };
}
/* 69.4 */
type M = number[][]; const A: M = [[1, 2, 0], [3, 1, 4], [0, 5, 2]], BB: M = [[2, 1, 3], [0, 4, 1], [1, 2, 2]], BIEN: M = [[2, 9, 5], [10, 15, 18], [2, 24, 9]], MAL: M = [[2, 9, 5], [10, 15, 18], [2, 24, 8]];
const por = (m: M, v: number[]) => m.map((f) => f.reduce((s, a, i) => s + a * v[i], 0));
export function freivalds(o: string): { igual: boolean; laminas: Lamina[] } {
  const c = o === 'C bien' ? BIEN : MAL, r = o === 'C mal, sin suerte' ? [1, 1, 0] : [1, 0, 1], br = por(BB, r), abr = por(A, br), cr = por(c, r), igual = abr.join() === cr.join();
  const mal = (f: number, k: number) => (c === MAL && f === 2 && k === 2 ? 'aviso' : ''), mc = rotulo('C, lo que alguien dice que da A × B') + rejilla(c, mal as never, { w: 44, h: 30 });
  return { igual, laminas: [{ html: rotulo('A') + rejilla(A, () => '', { w: 44, h: 30 }) + rotulo('B') + rejilla(BB, () => '', { w: 44, h: 30 }) + mc, frase: c === MAL ? '¿Es C = A × B? El número marcado está mal: debería ser 9. El programa no lo sabe.' : '¿Es C = A × B? Rehacer la multiplicación cuesta n × n × n.' }, { html: mc + fila('r, al azar', r, () => 'actual'), frase: 'Se eligen ceros y unos al azar: el vector r.' }, { html: fila('r', r, () => 'actual') + fila('B × r', br, () => 'celeste') + fila('A × (B × r)', abr, () => 'celeste'), frase: 'Primero B por r. Después, A por el resultado. Son dos cuentas de n × n.' }, { html: fila('A × (B × r)', abr, (i) => (abr[i] === cr[i] ? 'celeste' : 'aviso')) + fila('C × r', cr, (i) => (abr[i] === cr[i] ? 'celeste' : 'aviso')) + operacion(igual ? 'iguales' : 'distintos'), frase: !igual ? 'No coinciden: C está mal, seguro.' : c === MAL ? 'Coinciden… y C está mal. Hubo un 0 justo en la columna del fallo. Por eso se repite con otros r.' : 'Coinciden. Con veinte r distintos, la duda es de una entre un millón.' }] };
}
/* 69.5 */
export function llena(): { ocupados: number[]; laminas: Lamina[] } {
  const m = 60, k = 4, sig = dado(11), bits = new Set<number>(), oc: number[] = [], l: Lamina[] = [];
  const g = (nuevos: number[]) => rejilla(Array.from({ length: 5 }, (_, f) => Array.from({ length: 12 }, (_, c) => (bits.has(f * 12 + c) ? 1 : 0))), (f, c) => (nuevos.includes(f * 12 + c) ? 'actual' : bits.has(f * 12 + c) ? 'celeste' : ''), { w: 30, h: 28 });
  l.push({ html: g([]), frase: 'Un filtro vacío: 60 bits a 0. Cada elemento enciende 4.' });
  for (let n = 1; n <= 24; n++) { const h1 = sig(), h2 = sig(), p = Array.from({ length: k }, (_, i) => (h1 + i * h2) % m); p.forEach((x) => bits.add(x)); if ([1, 2, 4, 6, 10, 16, 24].includes(n)) { oc.push(bits.size); const e = (bits.size / m) ** k * 100; l.push({ html: g(p) + operacion(`${bits.size} de 60 · falsa alarma ${e < 1 ? e.toFixed(1) : Math.round(e)} %`.replace('.', ',')), frase: n === 1 ? 'Entra el primero.' : n === 6 ? 'Con 6 elementos hay 10 bits por cada uno: el error es pequeño.' : n === 24 ? 'Con 24 está casi lleno. Dice «quizá» a casi todo: ya no sirve de nada.' : `Van ${n} elementos.` }); } }
  return { ocupados: oc, laminas: l };
}
/* 69.6 */
export const HASHES: [string, string][] = [['ana', '01101100'], ['eva', '00010110'], ['luis', '10110001'], ['ana', '01101100'], ['sara', '00001011'], ['juan', '11010010'], ['rosa', '10000101'], ['ana', '01101100']];
export function rachas(): { r: number[]; laminas: Lamina[] } {
  const r = [0, 0, 0, 0], l: Lamina[] = [], grupos = (g = -1) => fila('La mejor racha de cada grupo', r, (i) => (i === g ? 'encontrado' : r[i] ? 'celeste' : '')); l.push({ html: grupos(), frase: 'Ocho visitas de seis personas. Solo hay sitio para cuatro números pequeños.' });
  const vistos = new Set<string>(); HASHES.forEach(([n, h]) => { const g = parseInt(h.slice(0, 2), 2), z = h.slice(2).indexOf('1') + 1, sube = z > r[g], rep = vistos.has(n); vistos.add(n); r[g] = Math.max(r[g], z); l.push({ html: fila(`${n} · su hash`, [...h], (i) => (i < 2 ? 'otro' : i < 1 + z ? 'aviso' : i === 1 + z ? 'actual' : '')) + grupos(g), frase: `Grupo ${g}. ${z - 1 === 0 ? 'Ningún cero' : z === 2 ? 'Un cero' : `${z - 1} ceros`} antes del primer 1: vale ${z}. ${rep ? `${n} ya vino: el mismo hash, y no cambia nada.` : sube ? 'Es el récord del grupo: se guarda.' : 'No supera el récord.'}` }); });
  l.push({ html: grupos() + operacion(r.map((x) => 2 ** x).join(' · ')), frase: 'Una racha de r aparece más o menos una vez de cada 2 elevado a r. Con muchos grupos se hace una media y sale cuántos hay.' }); return { r, laminas: l };
}
/* 69.7 */
export const mezcla = (t: string) => { let h = 2026; for (const x of t) h = (h * 48271 + x.charCodeAt(0)) % 2147483647; for (let i = 0; i < 3; i++) h = ((h ^ (h >> 15)) * 48271) % 2147483647; return h; };
export const PASAN = 'sol sol mar sol luz mar sol pez rio sol flor mar'.split(' ');
export function cuentas(): { veces: Record<string, number>; laminas: Lamina[] } {
  const ks = [48271, 69621, 16807], t = ks.map(() => Array(6).fill(0) as number[]), pos = (x: string) => ks.map((k) => Number((BigInt(mezcla(x)) * BigInt(k)) % 2147483647n) % 6), l: Lamina[] = [];
  const g = (p: number[], e: 'actual' | 'aviso', min = -1) => rejilla(t, (f, c) => (p[f] === c ? (f === min ? 'encontrado' : e) : ''), { cab: [0, 1, 2, 3, 4, 5], lado: ['1', '2', '3'], w: 48, h: 38 }); l.push({ html: g([], 'actual'), frase: 'Tres filas de seis contadores. Cada fila reparte las palabras a su manera.' });
  PASAN.forEach((x, i) => { const p = pos(x); p.forEach((c, f) => t[f][c]++); if (i < 5 || i === PASAN.length - 1) l.push({ html: g(p, 'actual') + operacion(`${i + 1} de ${PASAN.length}`), frase: `Pasa «${x}»: suma 1 en una casilla de cada fila.${i === PASAN.length - 1 ? ' Ya han pasado las doce.' : ''}` }); });
  const real = (x: string) => PASAN.filter((y) => y === x).length, veces: Record<string, number> = {}; for (const x of ['sol', 'mar', 'luz', 'nube']) { const p = pos(x), v = p.map((c, f) => t[f][c]), m = Math.min(...v); veces[x] = m; l.push({ html: g(p, 'aviso', v.indexOf(m)) + operacion(`mínimo de ${v.join(', ')} = ${m}`), frase: `¿Cuántas veces pasó «${x}»? La respuesta es ${m}. ${m === real(x) ? 'Exacto.' : `De verdad ${real(x) ? `${real(x) === 1 ? 'fue 1' : `fueron ${real(x)}`}` : 'no pasó nunca'}: comparte casillas en las tres filas.`}` }); }
  return { veces, laminas: l };
}
export const azar: Record<string, Dibujo> = {
  'aza-quicksort': { nombre: 'El pivote, fijo o al azar', etiqueta: 'El pivote', opciones: ['Siempre el último', 'Al azar'], hace: (o) => parte(o === 'Al azar').laminas },
  'aza-baraja': { nombre: '¿Salen todos los órdenes igual?', etiqueta: 'La baraja', opciones: ['Justa', 'Tramposa'], hace: (o) => suertes(o === 'Justa').laminas },
  'aza-reservorio': { nombre: 'Dos elegidos de un flujo', hace: () => reservorio().laminas },
  'aza-freivalds': { nombre: 'Comprobar sin rehacer', etiqueta: 'El caso', opciones: ['C bien', 'C mal, con suerte', 'C mal, sin suerte'], hace: (o) => freivalds(o).laminas },
  'aza-bloom': { nombre: 'Un filtro que se llena', hace: () => llena().laminas },
  'aza-hyperloglog': { nombre: 'Contar con rachas de ceros', hace: () => rachas().laminas },
  'aza-countmin': { nombre: 'Tres filas de contadores', hace: () => cuentas().laminas },
};
