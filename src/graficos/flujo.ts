// Gráficos de la sección 40: flujo en redes.
import { operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, type Lamina } from './base.ts';
import { MAPA6 } from './caminos.ts';
import type { Dibujo } from './lineales.ts';
import { GRIS, lista, red, rejilla, type Red } from './red.ts';

const ROSA = '#ff7cc4';
export const TUBOS: Red = { n: MAPA6.n, a: [['0', '1', 9], ['0', '2', 6], ['1', '2', 3], ['1', '3', 5], ['2', '4', 8], ['4', '3', 2], ['3', '5', 7], ['4', '5', 7]], dirigido: true };
export const ROMBO: Red = { n: { 0: [50, 105], 1: [215, 40], 2: [215, 170], 3: [380, 105] }, a: [['0', '1', 3], ['0', '2', 3], ['1', '2', 3], ['1', '3', 3], ['2', '3', 3]], dirigido: true };
interface Paso { nodos: string[]; tramos: [number, boolean][]; pasa: number; lleva: number[] }
/** Caminos con hueco: en profundidad o en anchura. Cada tramo dice la arista y si va al revés */
export function caminosDe(g: Red, fin: string, modo: 'dfs' | 'bfs'): Paso[] {
  const lleva = g.a.map(() => 0), ps: Paso[] = [], cap = (i: number) => Number(g.a[i][2]);
  const salen = (x: string) => g.a.flatMap(([a, b], i): [string, number, boolean][] => (a === x && lleva[i] < cap(i) ? [[b, i, false]] : b === x && lleva[i] > 0 ? [[a, i, true]] : [])).sort((p, q) => p[0].localeCompare(q[0]));
  for (;;) {
    const de: Record<string, [string, number, boolean] | null> = { 0: null };
    if (modo === 'bfs') { const c = ['0']; for (const x of c) for (const [v, i, r] of salen(x)) if (!(v in de)) { de[v] = [x, i, r]; c.push(v); } } else { const f = (x: string): boolean => { if (x === fin) return true; for (const [v, i, r] of salen(x)) if (!(v in de)) { de[v] = [x, i, r]; if (f(v)) return true; } return false; }; f('0'); }
    if (!(fin in de)) return ps;
    const nodos = [fin], tramos: [number, boolean][] = []; for (let d = de[fin]; d; d = de[d[0]]) { nodos.unshift(d[0]); tramos.unshift([d[1], d[2]]); }
    const pasa = Math.min(...tramos.map(([i, r]) => (r ? lleva[i] : cap(i) - lleva[i]))); for (const [i, r] of tramos) lleva[i] += r ? -pasa : pasa; ps.push({ nodos, tramos, pasa, lleva: [...lleva] });
  }
}
const pinta = (g: Red, lleva: number[], a: (i: number) => string, e: (x: string) => Estado = () => '') => red(g, { peso: (i) => `${lleva[i]}/${g.a[i][2]}`, a, e });
function llena(g: Red, fin: string, modo: 'dfs' | 'bfs'): Lamina[] {
  const ps = caminosDe(g, fin, modo), l: Lamina[] = [{ html: operacion('llegan 0') + pinta(g, g.a.map(() => 0), () => ''), frase: 'Todo vacío. En cada tubería, lo que lleva y lo que cabe.' }]; let antes = g.a.map(() => 0), t = 0;
  for (const p of ps) {
    const reves = p.tramos.find((x) => x[1]), col = (i: number) => { const q = p.tramos.find((x) => x[0] === i); return q ? (q[1] ? ROSA : AMARILLO) : ''; }, e = (x: string): Estado => (p.nodos.includes(x) ? 'actual' : '');
    l.push({ html: operacion(`llegan ${t}`) + pinta(g, antes, col, e), frase: `Camino con hueco: ${p.nodos.join(' → ')}. ${reves ? `De ${g.a[reves[0]][1]} a ${g.a[reves[0]][0]} se va al revés: se devuelve agua.` : `En el tramo más estrecho caben ${p.pasa}.`}` }); t += p.pasa; antes = p.lleva;
    l.push({ html: operacion(`llegan ${t}`) + pinta(g, antes, (i) => (antes[i] === Number(g.a[i][2]) ? CELESTE : antes[i] ? LIMA : '')), frase: `Pasan ${p.pasa} más: ya llegan ${t}. En azul, las tuberías llenas.` });
  }
  l.push({ html: operacion(`llegan ${t}`) + pinta(g, antes, (i) => (antes[i] === Number(g.a[i][2]) ? CELESTE : antes[i] ? LIMA : '')), frase: `Ya no queda ningún camino con hueco. El máximo es ${t}.` }); return l;
}
function maximo(o: string): Lamina[] {
  const k = { 'Un camino': 1, 'Dos caminos': 2, 'Lo máximo': 4 }[o]!, ps = caminosDe(TUBOS, '5', 'bfs').slice(0, k), t = ps.reduce((s, p) => s + p.pasa, 0), w = ps.at(-1)!.lleva;
  return [{ html: red(TUBOS), frase: 'El depósito es el 0, y la ciudad, el 5. Cada número es lo que cabe por esa tubería.' }, { html: operacion(`llegan ${t}`) + pinta(TUBOS, w, (i) => (w[i] === Number(TUBOS.a[i][2]) ? CELESTE : w[i] ? LIMA : GRIS)), frase: `Llegan ${t} litros por segundo.${k === 4 ? ' No se puede más.' : ' Todavía cabe más.'} En azul, las tuberías llenas.` }];
}
export const cortar = (A: string[]) => TUBOS.a.map((a, i) => i).filter((i) => A.includes(TUBOS.a[i][0]) && !A.includes(TUBOS.a[i][1]));
function corte(o: string): Lamina[] {
  const A = { 'El más barato': ['0', '1', '2'], 'Junto al depósito': ['0'], 'Junto a la ciudad': ['0', '1', '2', '3', '4'] }[o]!, c = cortar(A), v = c.map((i) => Number(TUBOS.a[i][2])), s = v.reduce((a, b) => a + b), e = (x: string): Estado => (A.includes(x) ? 'celeste' : 'otro'), w = caminosDe(TUBOS, '5', 'bfs').at(-1)!.lleva;
  return [{ html: red(TUBOS, { e }), frase: `A un lado, el depósito${A.length > 1 ? ' con otros nodos' : ', solo'}. Al otro, la ciudad.` }, { html: red(TUBOS, { e, a: (i) => (c.includes(i) ? AMARILLO : GRIS) }), frase: `Tuberías que van del azul al rosa: ${v.join(' + ')} = ${s}. Toda el agua pasa por ellas.` }, { html: operacion('llegan 13') + pinta(TUBOS, w, (i) => (c.includes(i) ? (w[i] === Number(TUBOS.a[i][2]) ? CELESTE : AMARILLO) : GRIS), e), frase: s === 13 ? 'El flujo máximo es 13: justo lo mismo. Todas las del corte van llenas.' : `El flujo máximo es 13, y por este corte cabrían ${s}. No es el que manda.` }];
}
export const QUIERE: Record<string, string[]> = { A: ['0', '1'], B: ['0'], C: ['1', '2', '3'], D: ['2'] };
const BI: Red = { n: Object.fromEntries([...'ABCD'].flatMap((p, i) => [[p, [120, 25 + i * 58]], [String(i), [310, 25 + i * 58]]])), a: Object.entries(QUIERE).flatMap(([p, ts]) => ts.map((t): [string, string] => [p, t])) };
export function empareja(): { dueno: Record<string, string>; laminas: Lamina[] } {
  const d: Record<string, string> = {}, l: Lamina[] = [], foto = (frase: string, camino: string[] = [], quien = '') => l.push({ html: red(BI, { e: (x) => (x === quien ? 'actual' : d[x] || Object.values(d).includes(x) ? 'encontrado' : ''), a: (i) => { const [p, t] = BI.a[i]; return camino.includes(`${p}${t}`) ? (d[t] === p ? ROSA : AMARILLO) : d[t] === p ? LIMA : ''; } }), frase });
  foto('A la izquierda, personas. A la derecha, tareas. Cada raya es una tarea que esa persona sabe hacer.');
  for (const p of Object.keys(QUIERE)) {
    const vis = new Set<string>(), pasos: [string, string][] = [], busca = (x: string): boolean => { for (const t of QUIERE[x]) { if (vis.has(t)) continue; vis.add(t); if (!d[t] || busca(d[t])) { pasos.unshift([x, t]); return true; } } return false; };
    if (!busca(p)) { foto(`${p} se queda sin tarea.`, [], p); continue; }
    if (pasos.length > 1) { const toca = pasos.flatMap(([x, t]) => (d[t] ? [`${x}${t}`, `${d[t]}${t}`] : [`${x}${t}`])); foto(`${p} quiere la ${pasos[0][1]}, que está ocupada. ${pasos.slice(1).map(([x, t]) => `${x} puede pasar a la ${t}`).join(', y ')}, que está libre.`, toca, p); }
    for (const [x, t] of pasos) d[t] = x; foto(pasos.length > 1 ? `Se cambian, y ${p} se queda con la ${pasos[0][1]}. Nadie se queda sin tarea.` : `${p} se queda con la ${pasos[0][1]}, que estaba libre.`, [], p);
  }
  return { dueno: d, laminas: l };
}
export const COSTO = [[1, 2, 6], [2, 6, 7], [5, 4, 6]];
export function asigna(c: number[][]): { dueno: number[]; pasos: { sube: number[]; dueno: number[] }[] } {
  const n = c.length, d: number[] = Array(n).fill(-1), pasos: { sube: number[]; dueno: number[] }[] = [];
  for (let p = 0; p < n; p++) { const s = [...c[p]], pr = Array(n).fill(-1); for (let ca = true; ca; ) { ca = false; for (let t = 0; t < n; t++) if (d[t] >= 0) for (let u = 0; u < n; u++) { const w = s[t] - c[d[t]][t] + c[d[t]][u]; if (w < s[u]) { s[u] = w; pr[u] = t; ca = true; } } } let t = -1; for (let u = 0; u < n; u++) if (d[u] < 0 && (t < 0 || s[u] < s[t])) t = u; while (pr[t] >= 0) { d[t] = d[pr[t]]; t = pr[t]; } d[t] = p; pasos.push({ sube: s, dueno: [...d] }); }
  return { dueno: d, pasos };
}
function asignar(o: string): Lamina[] {
  const P = 'ABC', tabla = (d: number[], q = -1) => rejilla(COSTO, (f, c) => (d[c] === f ? 'encontrado' : f === q ? 'aviso' : ''), { cab: ['tarea 0', 'tarea 1', 'tarea 2'], lado: [...P], w: 76, h: 38 }), total = (d: number[]) => d.reduce((s, p, t) => s + (p < 0 ? 0 : COSTO[p][t]), 0), l: Lamina[] = [{ html: tabla([-1, -1, -1]), frase: 'Lo que cobra cada persona por cada tarea. Una tarea para cada una.' }];
  if (o === 'Con prisa') { const d = [-1, -1, -1]; for (let p = 0; p < 3; p++) { let t = -1; for (let u = 0; u < 3; u++) if (d[u] < 0 && (t < 0 || COSTO[p][u] < COSTO[p][t])) t = u; d[t] = p; l.push({ html: operacion(`total ${total(d)}`) + tabla(d), frase: `${P[p]} coge la más barata de las libres: la ${t}, por ${COSTO[p][t]}.${p === 2 ? ' En total, 13. Se puede mejorar.' : ''}` }); } return l; }
  let antes = [-1, -1, -1]; asigna(COSTO).pasos.forEach(({ dueno }, p) => { const cambia = antes.flatMap((q, t) => (q >= 0 && dueno[t] !== q ? [`${P[q]} pasa a la ${dueno.indexOf(q)}`] : [])), suma = total(dueno) - total(antes); l.push({ html: operacion(`total ${total(antes)}`) + tabla(antes, p), frase: `Llega ${P[p]}. ¿Qué cambio sube menos el total?` }, { html: operacion(`total ${total(dueno)}`) + tabla(dueno), frase: `${P[p]} se queda con la ${dueno.indexOf(p)}${cambia.length ? `, y ${lista(cambia)}` : ''}. El total sube ${suma}.${p === 2 ? ' No se puede gastar menos.' : ''}` }); antes = dueno; }); return l;
}
export const flujo: Record<string, Dibujo> = {
  'flu-maximo': { nombre: 'Agua por tuberías', etiqueta: 'Reparto', opciones: ['Un camino', 'Dos caminos', 'Lo máximo'], hace: maximo }, 'flu-ford': { nombre: 'Devolver agua', hace: () => llena(ROMBO, '3', 'dfs') }, 'flu-karp': { nombre: 'Edmonds-Karp', hace: () => llena(TUBOS, '5', 'bfs') },
  'flu-corte': { nombre: 'Un corte', etiqueta: 'Corte', opciones: ['El más barato', 'Junto al depósito', 'Junto a la ciudad'], hace: corte }, 'flu-parejas': { nombre: 'Personas y tareas', hace: () => empareja().laminas }, 'flu-asignar': { nombre: 'Asignar tareas', etiqueta: 'Manera', opciones: ['Con prisa', 'La mejor'], hace: asignar },
};
