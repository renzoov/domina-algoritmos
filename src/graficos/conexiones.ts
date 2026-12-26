// Gráficos de la sección 63: patrones con grafos. Cada lámina sale de ejecutar el algoritmo.
import { fila, operacion, type Estado } from './arboles.ts';
import { AMARILLO, LIMA, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, red, rejilla, rotulo, une, vecinos, type Red } from './red.ts';

const los = (xs: string[]) => { const s = lista(xs.map((x) => `el ${x}`)); return s[0].toUpperCase() + s.slice(1); };

/* 63.1 */
export function islas(mapa: string[], interiores: boolean): { n: number; laminas: Lamina[] } {
  const m = mapa.map((f) => [...f]), alto = m.length, ancho = m[0].length, de: number[][] = m.map((f) => f.map(() => 0)), l: Lamina[] = []; let n = 0, ahora: string[] = [];
  const foto = (frase: string) => l.push({ html: rejilla(mapa.map((f) => [...f]), (f, c): Estado => (ahora.includes(`${f},${c}`) ? 'actual' : de[f][c] > 0 ? 'encontrado' : de[f][c] < 0 ? 'fuera' : mapa[f][c] === '1' ? 'celeste' : ''), { w: 38, h: 32 }) + operacion(`islas ${n}`), frase });
  const hunde = (f: number, c: number, k: number): number => { if (m[f]?.[c] !== '1') return 0; m[f][c] = '0'; de[f][c] = k; ahora.push(`${f},${c}`); return 1 + hunde(f + 1, c, k) + hunde(f - 1, c, k) + hunde(f, c + 1, k) + hunde(f, c - 1, k); };
  foto(interiores ? '1 es tierra y 0, agua. ¿Cuántas islas no tocan el borde del mapa?' : '1 es tierra y 0, agua. ¿Cuántas islas hay?');
  if (interiores) for (let f = 0; f < alto; f++) for (let c = 0; c < ancho; c++) if ((f === 0 || c === 0 || f === alto - 1 || c === ancho - 1) && m[f][c] === '1') { ahora = []; const t = hunde(f, c, -1); foto(`Esta toca el borde: se borra entera, ${t === 1 ? 'su única casilla' : `sus ${t} casillas`}. No cuenta.`); }
  for (let f = 0; f < alto; f++) for (let c = 0; c < ancho; c++) if (m[f][c] === '1') { ahora = []; n++; const t = hunde(f, c, n); foto(`Tierra sin visitar en la fila ${f}, columna ${c}: una isla más. Se hunde${t === 1 ? ' su única casilla' : `n sus ${t} casillas`} para no contarla otra vez.`); }
  ahora = []; foto(`No queda tierra. Hay ${n}.`); return { n, laminas: l };
}
/* 63.2 */
const ANILLO: Red = { n: { 1: [60, 40], 2: [160, 40], 3: [160, 130], 4: [60, 130] }, a: [['1', '2'], ['2', '3'], ['3', '4'], ['4', '1']] };
export function clona(g: Red, ini: string): { hechos: string[]; laminas: Lamina[] } {
  const v = vecinos(g), copia = new Set([ini]), cables = new Set<number>(), pend = [ini], l: Lamina[] = [], par = (id: string) => `${id}'`;
  const foto = (ahora: string, frase: string) => { const n: Red['n'] = { ...g.n }, a: Red['a'] = [...g.a]; for (const c of copia) n[par(c)] = [g.n[c][0] + 215, g.n[c][1]]; for (const i of cables) a.push([par(g.a[i][0]), par(g.a[i][1])]); l.push({ html: red({ n, a }, { e: (id) => (id === ahora ? 'actual' : id.endsWith("'") ? 'encontrado' : copia.has(id) ? 'celeste' : ''), alto: 160 }) + fila('por mirar', pend), frase }); };
  foto('', `A la izquierda, el original. Se crea la copia del ${ini} y se apunta en el mapa.`);
  while (pend.length) { const u = pend.pop()!, nuevos: string[] = [], ya: string[] = []; for (const w of v[u]) { if (!copia.has(w)) { copia.add(w); pend.push(w); nuevos.push(w); } else ya.push(w); cables.add(une(g, u, w)); } foto(u, `Vecinos del ${u}: ${lista(v[u])}. ${nuevos.length ? `Se ${nuevos.length === 1 ? 'crea la copia' : 'crean las copias'} de ${lista(nuevos)}. ` : ''}${ya.length ? `${los(ya)} ya ${ya.length === 1 ? 'tenía copia: se usa esa' : 'tenían copia: se usan esas'}.` : ''}`.trim()); }
  foto('', `Cada original, una sola copia. Las copias solo se unen entre ellas.`); return { hechos: [...copia], laminas: l };
}
/* 63.3 */
const CURSOS: Red = { n: { 0: [45, 85], 1: [145, 35], 2: [145, 135], 3: [250, 35], 4: [350, 35] }, a: [['0', '1'], ['1', '3'], ['0', '2'], ['3', '4']], dirigido: true };
export function cursos(g: Red): { orden: string[]; previos: Record<string, string[]>; laminas: Lamina[] } {
  const v = vecinos(g), ids = Object.keys(g.n), falta: Record<string, number> = Object.fromEntries(ids.map((k) => [k, g.a.filter(([, b]) => b === k).length])), previos: Record<string, string[]> = Object.fromEntries(ids.map((k) => [k, []])), orden = ids.filter((k) => !falta[k]), l: Lamina[] = [], hechos: string[] = [];
  const foto = (u: string, frase: string) => l.push({ html: red(g, { e: (k) => (k === u ? 'actual' : hechos.includes(k) ? 'encontrado' : orden.includes(k) ? 'aviso' : ''), marca: (k) => falta[k] || '', alto: 165 }) + rotulo('antes de cada uno') + rejilla([ids.map((k) => previos[k].join(' ') || '—')], (_, c) => (ids[c] === u ? 'actual' : ''), { cab: ids, w: 76, h: 30 }), frase }); foto('', 'Una flecha de 0 a 1: hay que hacer el 0 antes. Encima, cuántos requisitos faltan.');
  for (const u of orden) { const t = v[u]; for (const w of t) { previos[w] = [...new Set([...previos[w], ...previos[u], u])].sort(); if (--falta[w] === 0) orden.push(w); } foto(u, t.length ? `Se hace el ${u}. ${los(t)} ${t.length === 1 ? 'hereda' : 'heredan'} todo lo que pedía el ${u}, y al propio ${u}.` : `Se hace el ${u}. No abre ningún otro.`); hechos.push(u); }
  foto('', orden.length === ids.length ? `Se han hecho los ${ids.length}. Para el 4 hacen falta ${lista(previos['4'] ?? [])}; el 2, no.` : `Solo se han podido hacer ${orden.length}: los demás se piden en círculo.`); return { orden, previos, laminas: l };
}
/* 63.4 */
const PALABRAS: Red = { n: { masa: [45, 100], casa: [130, 50], mesa: [130, 150], cosa: [225, 50], pesa: [225, 150], coso: [320, 50], peso: [320, 150] }, a: [['masa', 'casa'], ['masa', 'mesa'], ['casa', 'cosa'], ['cosa', 'coso'], ['mesa', 'pesa'], ['pesa', 'peso']] };
const molde = (a: string, b: string) => [...a].map((x, i) => (x === b[i] ? x : '*')).join('');
export function escalera(g: Red, a: string, b: string): { largo: number; laminas: Lamina[] } {
  const v = vecinos(g), d: Record<string, number> = { [a]: 1 }, pad: Record<string, string> = {}, cola = [a], l: Lamina[] = [], camino: string[] = [];
  const foto = (u: string, frase: string) => l.push({ html: red(g, { r: 26, e: (k) => (camino.includes(k) ? 'encontrado' : k === u ? 'actual' : k in d ? 'celeste' : ''), marca: (k) => d[k] ?? '', a: (i) => (camino.includes(g.a[i][0]) && camino.includes(g.a[i][1]) ? AMARILLO : ''), peso: (i) => molde(g.a[i][0], g.a[i][1]), alto: 190 }), frase }); foto('', `De «${a}» a «${b}», cambiando una letra cada vez. Dos palabras se unen si comparten un molde.`);
  for (const u of cola) { if (u === b) break; const n = v[u].filter((w) => !(w in d)); for (const w of n) { d[w] = d[u] + 1; pad[w] = u; cola.push(w); } foto(u, n.length ? `Desde «${u}» se llega a ${lista(n.map((x) => `«${x}»`))}: peldaño ${d[n[0]]}.` : `Desde «${u}» no hay palabras nuevas.`); }
  for (let x: string | undefined = (d[b] ? b : undefined); x; x = pad[x]) camino.unshift(x); foto('', `La escalera más corta: ${camino.join(', ')}. ${camino.length} palabras.`); return { largo: camino.length, laminas: l };
}
/* 63.5 */
const RETRASOS: Red = { n: { 0: [45, 85], 1: [180, 35], 2: [180, 145], 3: [330, 90] }, a: [['0', '1', 1], ['0', '2', 4], ['1', '2', 2], ['1', '3', 6], ['2', '3', 1]], dirigido: true };
export function retrasos(g: Red, o: string): { t: Record<string, number>; laminas: Lamina[] } {
  const ids = Object.keys(g.n), t: Record<string, number> = Object.fromEntries(ids.map((k) => [k, k === o ? 0 : Infinity])), hechos: string[] = [], l: Lamina[] = []; const foto = (u: string, frase: string, us: number[] = []) => l.push({ html: red(g, { e: (k) => (k === u ? 'actual' : hechos.includes(k) ? 'encontrado' : t[k] < Infinity ? 'aviso' : ''), marca: (k) => (t[k] < Infinity ? t[k] : '?'), a: (i) => (us.includes(i) ? LIMA : ''), alto: 180 }), frase }); foto('', `El ${o} manda un aviso. Cada cable tarda lo que pone. ¿Cuándo lo tendrán todos?`);
  while (hechos.length < ids.length) { const u = ids.filter((k) => !hechos.includes(k)).reduce((a, b) => (t[b] < t[a] ? b : a)); if (t[u] === Infinity) break; const us: number[] = [], f: string[] = []; g.a.forEach(([a, b, w], i) => { if (a !== u) return; const n = t[u] + Number(w), an = t[b]; us.push(i); if (n < an) { t[b] = n; f.push(`al ${b} le llega en ${n}${an < Infinity ? ` y no en ${an}` : ''}`); } else f.push(`al ${b} no le mejora`); }); hechos.push(u); foto(u, `El ${u} lo recibe a los ${t[u]}: ya es seguro.${f.length ? ` Lo reenvía: ${f.join('; ')}.` : ' No tiene a quién reenviarlo.'}`, us); }
  const p = Math.max(...Object.values(t)); foto('', p < Infinity ? `El último lo recibe a los ${p}. Esa es la respuesta.` : 'A alguno no le llega nunca: −1.'); return { t, laminas: l };
}
/* 63.6 */
const CIUDADES: Red = { n: { 0: [60, 40], 1: [170, 40], 2: [115, 135], 3: [270, 40], 4: [370, 110] }, a: [['0', '1'], ['1', '2'], ['0', '2'], ['3', '4']] };
export function ciudades(g: Red): { grupos: number; sobran: number; laminas: Lamina[] } {
  const ids = Object.keys(g.n), jefe: Record<string, string> = Object.fromEntries(ids.map((k) => [k, k])), raiz = (k: string): string => (jefe[k] === k ? k : raiz(jefe[k])), l: Lamina[] = [], C: Estado[] = ['celeste', 'aviso', 'otro', 'encontrado', 'actual']; let n = ids.length; const sobran: number[] = [];
  const foto = (i: number, frase: string) => l.push({ html: red({ n: g.n, a: g.a.slice(0, i + 1) }, { e: (k) => C[ids.indexOf(raiz(k))], a: (j) => (sobran.includes(j) ? '#ff7cc4' : j === i ? LIMA : ''), alto: 165 }) + operacion(`grupos ${n}`), frase }); foto(-1, `${ids.length} ciudades sin ningún cable: ${n} grupos. Cada color es un grupo.`);
  g.a.forEach(([a, b], i) => { const x = raiz(a), y = raiz(b); if (x === y) { sobran.push(i); foto(i, `Cable ${a}-${b}: ya estaban en el mismo grupo. Este cable sobra.`); } else { jefe[x] = y; n--; foto(i, `Cable ${a}-${b}: une dos grupos. Queda${n === 1 ? '' : 'n'} ${n}.`); } });
  l.push({ html: l.at(-1)!.html, frase: `Quedan ${n} grupos y ${sobran.length === 1 ? 'sobra 1 cable' : `sobran ${sobran.length} cables`}. Moviendo ${n - 1}, todas conectadas.` }); return { grupos: n, sobran: sobran.length, laminas: l };
}
const MAPA = ['0000011', '0110001', '0100100', '0000100', '1000000'];
export const conexiones: Record<string, Dibujo> = {
  'con-islas': { nombre: 'Contar islas', etiqueta: 'Contar', opciones: ['Todas', 'Las que no tocan el borde'], hace: (o) => islas(MAPA, o !== 'Todas').laminas },
  'con-clona': { nombre: 'Copiar un grafo', hace: () => clona(ANILLO, '1').laminas },
  'con-cursos': { nombre: 'Cursos con requisitos', hace: () => cursos(CURSOS).laminas },
  'con-palabras': { nombre: 'Escalera de palabras', hace: () => escalera(PALABRAS, 'masa', 'peso').laminas },
  'con-retrasos': { nombre: 'Un aviso que se reenvía', hace: () => retrasos(RETRASOS, '0').laminas },
  'con-ciudades': { nombre: 'Unir ciudades', hace: () => ciudades(CIUDADES).laminas },
};
export { ANILLO, CIUDADES, CURSOS, MAPA, PALABRAS, RETRASOS };
