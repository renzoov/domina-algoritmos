// Gráficos de la sección 72: algoritmos en el mundo real.
import { hilera, operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, svg, type Lamina } from './base.ts';
import { plano, pto, seg } from './geometria.ts';
import type { Dibujo } from './lineales.ts';
import { GRIS, lista, red, rejilla, rotulo, type Red } from './red.ts';

const VERDE = '#00e676', fila = (n: string, xs: (string | number)[], e: (i: number) => Estado = () => '') => rotulo(n) + hilera(xs, e, () => '');

/* 72.1 */
const GENTE: [string, number][] = [['Lima', 35], ['Quito', 28], ['Lima', 52], ['Bogota', 40], ['Lima', 30], ['Quito', 33], ['Lima', 19], ['Bogota', 25]];
export function indice(): { filas: number[]; miradas: number; laminas: Lamina[] } {
  const ix = GENTE.map(([c, e], f): [string, number, number] => [c, e, f]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1])), t = (e: (f: number) => Estado = () => '') => rotulo('La tabla, como fue llegando') + rejilla(GENTE.map(([c, a], f) => [f, c, a]), (f) => e(f), { cab: ['fila', 'ciudad', 'edad'], w: 80, h: 25 }), x = (e: (f: number) => Estado = () => '') => rotulo('El índice') + rejilla(ix, (f) => e(f), { cab: ['ciudad', 'edad', 'fila'], w: 80, h: 25 });
  const a = ix.findIndex(([c, e]) => c === 'Lima' && e >= 30), l: Lamina[] = [{ html: t(), frase: 'Buscas a quienes viven en Lima y tienen de 30 a 40 años. Sin ayuda, hay que mirar las ocho filas.' }, { html: x(), frase: 'El índice: las mismas personas ordenadas por ciudad y, dentro, por edad. Cada una dice en qué fila está.' }], filas: number[] = []; let n = 0;
  for (let i = a; i < ix.length; i++) { n++; const ok = ix[i][0] === 'Lima' && ix[i][1] <= 40; if (ok) filas.push(ix[i][2]); l.push({ html: x((f) => (f === i ? (ok ? 'encontrado' : 'aviso') : f >= a && f < i ? 'encontrado' : 'fuera')) + operacion(`miradas ${n}`), frase: i === a ? 'Con búsqueda binaria se salta a la primera: Lima, 30.' : ok ? 'La siguiente está al lado: también vale.' : 'Esta ya se pasa de 40. Todo lo que sigue tampoco vale: fin.' }); if (!ok) break; }
  l.push({ html: t((f) => (filas.includes(f) ? 'encontrado' : 'fuera')), frase: `Solo queda ir a las filas ${lista(filas)} de la tabla.` }); return { filas, miradas: n, laminas: l };
}
/* 72.2 */
const AY = ['pan', 'leche', 'huevos', 'cafe'], HO = ['pan', 'huevos', 'te', 'cafe'];
export function diff(): { sale: string[]; laminas: Lamina[] } {
  const L = Array.from({ length: 5 }, () => Array(5).fill(0) as number[]); for (let i = 3; i >= 0; i--) for (let j = 3; j >= 0; j--) L[i][j] = AY[i] === HO[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
  const camino: [number, number][] = [[0, 0]], sale: string[] = [], g = (e: (f: number, c: number) => Estado) => rejilla(L, e, { cab: [...HO, 'fin'], lado: [...AY, 'fin'], w: 56, h: 34 }), l: Lamina[] = [{ html: fila('Ayer', AY) + fila('Hoy', HO), frase: 'Dos versiones de una lista. ¿Qué ha cambiado, tocando lo menos posible?' }, { html: g((f, c) => (f < 4 && c < 4 && AY[f] === HO[c] ? 'celeste' : '')), frase: 'Cada casilla: cuántas líneas comunes quedan desde ahí. En azul, donde las dos líneas son iguales.' }];
  let i = 0, j = 0; while (i < 4 || j < 4) { let q = ''; if (i < 4 && AY[i] === HO[j]) { sale.push(`= ${AY[i]}`); q = `«${AY[i]}» está en las dos: se baja en diagonal.`; i++; j++; } else if (j === 4 || (i < 4 && L[i + 1][j] >= L[i][j + 1])) { sale.push(`- ${AY[i]}`); q = `Bajar no pierde nada: se quita «${AY[i]}».`; i++; } else { sale.push(`+ ${HO[j]}`); q = `A la derecha: se añade «${HO[j]}».`; j++; } camino.push([i, j]); l.push({ html: g((f, c) => (f === i && c === j ? 'actual' : camino.some(([x, y]) => x === f && y === c) ? 'encontrado' : '')) + operacion(sale.at(-1)!), frase: q }); }
  l.push({ html: rejilla(sale.map((s) => [s]), (f) => (sale[f][0] === '=' ? '' : sale[f][0] === '-' ? 'otro' : 'encontrado'), { w: 160, h: 32 }), frase: 'Tres líneas iguales, una quitada y una añadida. Es lo que te enseña Git.' }); return { sale, laminas: l };
}
/* 72.3 */
const RUTA: Red = { n: { 0: [40, 250], 1: [150, 250], 2: [280, 250], 3: [390, 250], 4: [330, 175], 5: [95, 175], 6: [360, 100], 7: [190, 100], 8: [290, 40], 9: [110, 30] }, a: [['0', '5', 2], ['1', '5', 3], ['1', '7', 2], ['2', '7', 4], ['2', '8', 1], ['3', '8', 3], ['3', '6', 2], ['4', '6', 1], ['5', '6', 9], ['4', '9', 2], ['0', '9', 5], ['7', '8', 4]] };
export function rutas(): { km: number; laminas: Lamina[] } {
  const N = 10, d = Array.from({ length: N }, () => Array(N).fill(Infinity) as number[]); RUTA.a.forEach(([a, b, k]) => { d[+a][+b] = d[+b][+a] = Number(k); }); const antes = d.map((x) => [...x]); for (let v = 0; v < N; v++) for (let a = v + 1; a < N; a++) for (let b = v + 1; b < N; b++) if (a !== b) d[a][b] = Math.min(d[a][b], d[a][v] + d[v][b]);
  const todas: Red = { n: RUTA.n, a: [] }; for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) if (d[a][b] < Infinity) todas.a.push([String(a), String(b), d[a][b]]);
  const sube = (s: number) => { const m = new Map([[s, 0]]), por = new Map<number, number>(); for (let v = s; v < N; v++) if (m.has(v)) for (let w = v + 1; w < N; w++) if (m.get(v)! + d[v][w] < (m.get(w) ?? Infinity)) { m.set(w, m.get(v)! + d[v][w]); por.set(w, v); } return { m, por }; }, A = sube(0), B = sube(3); let km = Infinity, cita = -1; for (const [v, x] of A.m) if (B.m.has(v) && x + B.m.get(v)! < km) { km = x + B.m.get(v)!; cita = v; }
  const pinta = (o: { m: Map<number, number>; por: Map<number, number> }, c: string, e: Estado) => ({ e: (id: string): Estado => (o.m.has(+id) ? e : 'fuera'), a: (i: number) => (o.por.get(+todas.a[i][1]) === +todas.a[i][0] ? c : GRIS), marca: (id: string) => o.m.get(+id) ?? '', peso: () => '' }), va = new Set<string>(); for (const o of [A, B]) for (let v = cita; o.por.has(v); v = o.por.get(v)!) va.add(`${o.por.get(v)}-${v}`);
  return { km, laminas: [{ html: red(RUTA, { r: 15 }), frase: 'Diez cruces. Cuanto más arriba, más importante: abajo, callejones; arriba, autopistas.' }, { html: red(todas, { r: 15, a: (i) => { const [a, b] = todas.a[i]; return antes[+a][+b] === d[+a][+b] ? '' : AMARILLO; }, peso: () => '' }), frase: 'Preparación, una sola vez: se quitan los cruces de abajo arriba y se dejan atajos, en amarillo.' }, { html: red(todas, { r: 15, ...pinta(A, LIMA, 'actual') }), frase: 'De 0 a 3. Desde 0, solo se sube: siempre a cruces más importantes.' }, { html: red(todas, { r: 15, ...pinta(B, CELESTE, 'celeste') }), frase: 'Desde 3, lo mismo. Los dos lados suben hacia las autopistas.' }, { html: red(todas, { r: 15, e: (id) => (+id === cita ? 'encontrado' : [...va].some((s) => s.split('-').includes(id)) ? 'celeste' : 'fuera'), a: (i) => (va.has(`${todas.a[i][0]}-${todas.a[i][1]}`) ? VERDE : GRIS), peso: (i) => (va.has(`${todas.a[i][0]}-${todas.a[i][1]}`) ? todas.a[i][2] : '') }) + operacion(`${km} km`), frase: `Se encuentran en ${cita}: ${A.m.get(cita)} + ${B.m.get(cita)} = ${km}. En un país entero se miran unos cientos de cruces, no millones.` }] };
}
/* 72.4 */
const PIX = [10, 12, 14, 16, 18, 20, 20, 20, 20];
export function filtro(): { antes: number; luego: number; laminas: Lamina[] } {
  const barras = svg('0 0 430 60', PIX.map((v, i) => `<rect x="${26 + i * 42}" y="6" width="42" height="48" fill="rgb(${v * 9},${v * 11},${v * 12})"/>`).join(''), 'mapa'), df = PIX.map((x, i) => x - (PIX[i - 1] ?? 0)), r = (xs: number[]) => xs.reduce<[number, number][]>((s, x) => { if (s.at(-1)?.[0] === x) s.at(-1)![1]++; else s.push([x, 1]); return s; }, []), a = r(PIX), b = r(df), T = (x: [number, number][]) => x.map(([v, n]) => `${v}×${n}`);
  return { antes: a.length, luego: b.length, laminas: [{ html: barras + fila('Los píxeles', PIX), frase: 'Una fila de una imagen que se aclara poco a poco.' }, { html: barras + fila('Por rachas', T(a), () => 'aviso') + operacion(`${a.length} rachas`), frase: 'Solo hay una racha de verdad, la del final. Comprime muy mal.' }, { html: fila('Los píxeles', PIX) + fila('Cada uno menos el anterior', df, (i) => (i ? 'celeste' : '')), frase: 'Ahora se resta a cada píxel el anterior. La información es la misma.' }, { html: fila('Diferencias por rachas', T(b), () => 'encontrado') + operacion(`${b.length} rachas`), frase: 'Tres rachas. El compresor no ha cambiado: han cambiado los datos que recibe.' }] };
}
/* 72.5 */
export const pot = (b: number, e: number, p: number): number => { let s = 1; for (; e; e--) s = (s * b) % p; return s; };
export function secreto(): { claves: number[]; laminas: Lamina[] } {
  const p = 23, g = 5, a = 6, b = 15, A = pot(g, a, p), B = pot(g, b, p), k = [pot(B, a, p), pot(A, b, p)], m = (f: string[][], e: (f: number, c: number) => Estado = () => '') => rejilla(f, e, { cab: ['Ana', 'a la vista', 'Luis'], w: 128, h: 40 }), f = [['', 'p = 23, g = 5', ''], ['secreto: 6', '', 'secreto: 15'], ['', `Ana envía ${A}`, ''], ['', `Luis envía ${B}`, ''], [`clave: ${k[0]}`, '', `clave: ${k[1]}`]], ver = (n: number) => m(f.map((x, i) => (i < n ? x : ['', '', ''])), (i, c) => (i === n - 1 && f[i][c] ? 'actual' : i < n && f[i][c] ? (c === 1 ? 'aviso' : 'celeste') : ''));
  return { claves: k, laminas: [{ html: ver(1), frase: 'Ana y Luis no se conocen y todo el mundo los escucha. Empiezan con dos números públicos.' }, { html: ver(2), frase: 'Cada uno piensa un número y no lo dice.' }, { html: ver(3), frase: `Ana calcula 5 elevado a 6, y el resto entre 23: ${A}. Lo envía a la vista de todos.` }, { html: ver(4), frase: `Luis hace lo mismo con su 15: ${B}.` }, { html: ver(5), frase: `Cada uno eleva lo que recibió a su secreto. A los dos les da ${k[0]}. Esa clave no ha pasado nunca por el medio.` }] };
}
/* 72.6 */
const PAG = ['el gato duerme y el gato come', 'el gato y el perro', 'un gato negro', 'el perro come'];
export function buscador(): { orden: number[]; laminas: Lamina[] } {
  const ix = new Map<string, Map<number, number>>(); PAG.forEach((t, p) => t.split(' ').forEach((w) => { const m = ix.get(w) ?? new Map(); m.set(p, (m.get(p) ?? 0) + 1); ix.set(w, m); })); const ws = ['gato', 'negro', 'perro', 'come', 'el'], pts = [0, 0, 0, 0], T = () => rejilla(ws.map((w) => [w, ...PAG.map((_, p) => ix.get(w)!.get(p) ?? '')]), (f, c) => (f < 2 && c === 0 ? 'actual' : f < 2 && ix.get(ws[f])!.has(c - 1) ? 'encontrado' : ''), { cab: ['palabra', 0, 1, 2, 3], w: 62, h: 32 });
  for (const w of ['gato', 'negro']) for (const [p, n] of ix.get(w)!) pts[p] += n * Math.log(4 / ix.get(w)!.size); const orden = [0, 1, 2, 3].filter((p) => pts[p]).sort((a, b) => pts[b] - pts[a] || a - b), c = (x: number) => x.toFixed(2).replace('.', ',');
  return { orden, laminas: [{ html: rejilla(PAG.map((t) => [t]), () => '', { lado: [0, 1, 2, 3], w: 300, h: 32 }), frase: 'Cuatro páginas. Alguien busca «gato negro».' }, { html: rejilla(ws.map((w) => [w, ...PAG.map((_, p) => ix.get(w)!.get(p) ?? '')]), () => '', { cab: ['palabra', 0, 1, 2, 3], w: 62, h: 32 }), frase: 'El índice, hecho de antemano: de cada palabra, en qué páginas sale y cuántas veces.' }, { html: T(), frase: 'Solo se miran dos filas. Lo demás no importa, aunque haya mil millones de páginas.' }, { html: rejilla([['gato', '3 de 4', c(Math.log(4 / 3))], ['negro', '1 de 4', c(Math.log(4))]], (f, k) => (k === 2 ? (f ? 'encontrado' : 'aviso') : ''), { cab: ['palabra', 'sale en', 'vale'], w: 100, h: 34 }), frase: '«negro» sale en una sola página: dice mucho. «gato» está en casi todas: dice poco.' }, { html: rejilla(orden.map((p) => [PAG[p], c(pts[p])]), (_, k) => (k ? 'encontrado' : ''), { lado: orden, w: 200, h: 34 }), frase: `Orden final: ${orden.join(', ')}. La página 0 dice «gato» dos veces, pero la 2 tiene la palabra rara.` }] };
}
/* 72.7 */
const NOTAS = [[5, 4, 1, 0, 0], [1, 0, 5, 0, 4], [5, 5, 0, 3, 1], [0, 1, 4, 2, 5]], QUIEN = ['Yo', 'Eva', 'Leo', 'Sol'];
export function gustos(): { otro: number; peli: number; laminas: Lamina[] } {
  const P = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0), cos = (a: number[], b: number[]) => P(a, b) / Math.sqrt(P(a, a) * P(b, b)), ps = NOTAS.map((n) => cos(NOTAS[0], n)), otro = [1, 2, 3].reduce((a, b) => (ps[b] > ps[a] ? b : a)), peli = [3, 4].reduce((a, b) => (NOTAS[otro][b] > NOTAS[otro][a] ? b : a)), g = (e: (f: number, c: number) => Estado) => rejilla(NOTAS.map((n) => n.map((x) => x || '')), e, { cab: ['P0', 'P1', 'P2', 'P3', 'P4'], lado: QUIEN, w: 58, h: 36 }), l: Lamina[] = [{ html: g((f) => (f ? '' : 'celeste')), frase: 'Las notas de cuatro personas a cinco películas. Un hueco es que no la ha visto. ¿Cuál me recomiendas?' }];
  for (const u of [1, 2, 3]) l.push({ html: g((f, c) => (f === 0 ? 'celeste' : f === u ? (NOTAS[0][c] && NOTAS[u][c] ? 'actual' : '') : 'fuera')) + operacion(`parecido ${Math.floor(ps[u] * 100)} de 100`), frase: u === 1 ? 'Con Eva: lo que a ella le encanta, a mí no me gustó.' : u === 2 ? 'Con Leo: los dos pusimos notas altas a las mismas.' : 'Con Sol: gustos contrarios.' });
  l.push({ html: g((f, c) => (f === otro ? (c === peli ? 'encontrado' : NOTAS[0][c] ? 'fuera' : 'aviso') : f === 0 ? 'celeste' : 'fuera')), frase: `${QUIEN[otro]} es quien más se me parece. De las que no he visto, la que más le gustó es P${peli}.` }); return { otro, peli, laminas: l };
}
/* 72.8 */
export function recta(ver = [0, 1, 2, 5, 1000]): { w: number; b: number; laminas: Lamina[] } {
  const xs = [1, 2, 3, 4], ys = [1.5, 2, 2.5, 3], l: Lamina[] = []; let w = 0, b = 0;
  for (let k = 0; k <= 1000; k++) { const es = xs.map((x, i) => w * x + b - ys[i]), err = es.reduce((s, e) => s + e * e, 0) / 4, n = (x: number) => x.toFixed(2).replace('.', ','); if (ver.includes(k)) l.push({ html: plano(6, 4, (X, Y) => { const ax = 0, bx = w * 6 + b > 4 ? (4 - b) / w : 6; return seg(X, Y, [ax, b], [bx, w * bx + b], k === 1000 ? VERDE : LIMA, 4) + xs.map((x, i) => seg(X, Y, [x, ys[i]], [x, w * x + b], '#ff5a5a', 2.5, '5 3') + pto(X, Y, [x, ys[i]], CELESTE)).join(''); }) + operacion(`w ${n(w)} · b ${n(b)} · error ${n(err)}`), frase: k === 0 ? 'Cuatro puntos y una recta que no sabe nada: w = 0 y b = 0. En rojo, lo que falla en cada punto.' : k === 1 ? 'Un paso. Se mira hacia dónde baja el error y se mueve un poco hacia allí.' : k === 1000 ? 'Mil pasos: la recta pasa por todos. Nadie le ha dicho la fórmula.' : `Tras ${k} pasos.` }); if (k === 1000) break; const gw = (2 * es.reduce((s, e, i) => s + e * xs[i], 0)) / 4, gb = (2 * es.reduce((s, e) => s + e, 0)) / 4; w -= 0.05 * gw; b -= 0.05 * gb; }
  return { w, b, laminas: l };
}
export const mundo: Record<string, Dibujo> = {
  'mun-indice': { nombre: 'Un índice por ciudad y edad', hace: () => indice().laminas },
  'mun-diff': { nombre: 'Qué ha cambiado', hace: () => diff().laminas },
  'mun-rutas': { nombre: 'Subir por los dos lados', hace: () => rutas().laminas },
  'mun-comprime': { nombre: 'Preparar antes de comprimir', hace: () => filtro().laminas },
  'mun-secreto': { nombre: 'Un secreto acordado en público', hace: () => secreto().laminas },
  'mun-buscador': { nombre: 'De la consulta a los resultados', hace: () => buscador().laminas },
  'mun-gustos': { nombre: '¿A quién me parezco?', hace: () => gustos().laminas },
  'mun-recta': { nombre: 'Aprender una recta', hace: () => recta().laminas },
};
