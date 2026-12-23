// Gráficos de la sección 37: caminos más cortos.
import { fila, type Estado } from './arboles.ts';
import { AMARILLO, LIMA, type Lamina } from './base.ts';
import { vecinas } from './grafos.ts';
import type { Dibujo } from './lineales.ts';
import { lista, red, rejilla, une, vecinos, type Red } from './red.ts';

export const MAPA6: Red = { n: { 0: [45, 115], 1: [155, 45], 2: [155, 190], 3: [275, 45], 4: [275, 190], 5: [385, 115] }, a: [['0', '1', 7], ['0', '2', 3], ['1', '2', 2], ['1', '3', 4], ['2', '3', 8], ['2', '4', 9], ['3', '4', 2], ['3', '5', 5], ['4', '5', 1]] };
const d2 = (x: number) => (x === Infinity ? '∞' : x), peso = (g: Red, a: string, b: string) => Number(g.a[une(g, a, b)][2]);
function mejora(): Lamina[] {
  const g = MAPA6, d: Record<string, number> = { 0: 0, 1: Infinity, 2: Infinity, 3: Infinity, 4: Infinity, 5: Infinity }, l: Lamina[] = [];
  const foto = (frase: string, k = -1, c = LIMA) => l.push({ html: red(g, { marca: (x) => d2(d[x]), a: (i) => (i === k ? c : '') }), frase }); foto('Encima, la mejor distancia conocida desde el 0. De los demás no se sabe nada: infinito.');
  d[1] = 7; foto('Por la arista 0-1: 0 + 7 = 7. Es mejor que infinito: se apunta.', 0); d[2] = 3; foto('Por la arista 0-2: 0 + 3 = 3. Se apunta.', 1); d[1] = 5; foto('Por la arista 2-1: 3 + 2 = 5. Había un 7: mejora. Se cambia por 5.', 2); foto('Por la arista 1-2: 5 + 2 = 7. Había un 3: no mejora. Se queda como está.', 2, AMARILLO); return l;
}
export function dijkstra(g: Red, de: string): { dist: Record<string, number>; padre: Record<string, string>; laminas: Lamina[] } {
  const v = vecinos(g), dist: Record<string, number> = Object.fromEntries(Object.keys(g.n).map((x) => [x, Infinity])), padre: Record<string, string> = {}, ok: string[] = [], l: Lamina[] = []; dist[de] = 0;
  const arbol = () => Object.entries(padre).map(([y, x]) => une(g, x, y)), foto = (x: string, frase: string, mira: number[] = []) => l.push({ html: red(g, { marca: (y) => d2(dist[y]), e: (y) => (y === x ? 'actual' : ok.includes(y) ? 'encontrado' : dist[y] < Infinity ? 'celeste' : ''), a: (i) => (mira.includes(i) ? LIMA : !x && arbol().includes(i) ? LIMA : '') }), frase }); foto('', `El ${de} está a 0. Los demás, a infinito.`);
  for (;;) { const x = Object.keys(g.n).filter((y) => !ok.includes(y) && dist[y] < Infinity).sort((a, b) => dist[a] - dist[b])[0]; if (x === undefined) break; ok.push(x); const t: string[] = [], mira: number[] = []; for (const y of v[x]) { if (ok.includes(y)) continue; mira.push(une(g, x, y)); const n = dist[x] + peso(g, x, y); if (n < dist[y]) { t.push(dist[y] === Infinity ? `el ${y} a ${n}` : `el ${y} baja de ${dist[y]} a ${n}`); dist[y] = n; padre[y] = x; } } foto(x, `El más cercano sin cerrar es el ${x}, a ${dist[x]}. Se cierra. ${t.length ? `Desde él: ${lista(t)}.` : 'No mejora a nadie.'}`, mira); }
  foto('', 'Todos cerrados. En verde, los caminos más cortos: forman un árbol.'); return { dist, padre, laminas: l };
}
function monticulo(): Lamina[] {
  const g = MAPA6, v = vecinos(g), dist: Record<string, number> = Object.fromEntries(Object.keys(g.n).map((x) => [x, Infinity])), m: [number, string][] = [[0, '0']], ok: string[] = [], l: Lamina[] = []; dist[0] = 0;
  const foto = (x: string, frase: string) => l.push({ html: red(g, { marca: (y) => d2(dist[y]), e: (y) => (y === x ? 'actual' : ok.includes(y) ? 'encontrado' : dist[y] < Infinity ? 'celeste' : '') }) + fila('montículo (distancia: nodo)', m.map(([d, x2]) => `${d}:${x2}`)), frase }); foto('', 'En el montículo, la pareja 0:0. Distancia 0, nodo 0.');
  while (m.length) { const [d, x] = m.shift()!; if (d > dist[x]) { foto(x, `Sale ${d}:${x}. El ${x} ya tiene un ${dist[x]}, que es mejor: pareja vieja, se tira.`); continue; } ok.push(x); const t: string[] = []; for (const y of v[x]) { const n = d + peso(g, x, y); if (n < dist[y]) { dist[y] = n; m.push([n, y]); t.push(`${n}:${y}`); } } m.sort((a, b) => a[0] - b[0] || Number(a[1]) - Number(b[1])); foto(x, `Sale ${d}:${x} y se cierra. ${t.length ? `Entra${t.length > 1 ? 'n' : ''} ${lista(t)}.` : 'No entra nadie.'}`); }
  return l;
}
export const NEG: Red = { n: { 0: [60, 105], 1: [215, 45], 2: [215, 170], 3: [370, 105] }, a: [['1', '3', 2], ['2', '1', -3], ['0', '1', 4], ['0', '2', 5]], dirigido: true };
export function bellman(o: string): { dist: number[]; ciclo: boolean; laminas: Lamina[] } {
  const con = o !== 'Sin ciclo', g: Red = con ? { ...NEG, a: [...NEG.a, ['3', '2', -2]] } : NEG, d = [0, Infinity, Infinity, Infinity], t: (string | number)[][] = [d.map(d2)], l: Lamina[] = [];
  const foto = (frase: string, mal = false) => l.push({ html: red(g, { marca: (x) => d2(d[Number(x)]) }) + rejilla(t, (f, c) => (f === t.length - 1 ? (mal ? 'otro' : f && t[f][c] !== t[f - 1][c] ? 'actual' : '') : ''), { cab: [0, 1, 2, 3], lado: t.map((_, i) => (i ? `ronda ${i}` : 'inicio')), w: 60, h: 28 }), frase }); foto('Una fila por ronda. Al empezar, solo se conoce el 0.');
  let ciclo = false; for (let r = 1; r <= 4; r++) { let c = 0; for (const [a, b, p] of g.a) { const n = d[Number(a)] + Number(p); if (n < d[Number(b)]) { d[Number(b)] = n; c++; } } t.push(d.map(d2)); if (r === 4) { ciclo = c > 0; foto(c ? 'Ronda 4: ¡sigue mejorando! Con 4 nodos no puede ser: hay un ciclo negativo.' : 'Ronda 4, de comprobación: nada cambia. Las distancias son definitivas.', c > 0); } else foto(`Ronda ${r}: se repasan todas las aristas. ${c} ${c === 1 ? 'mejora' : 'mejoras'}.`); }
  return { dist: d, ciclo, laminas: l };
}
export const RUEDA: Red = { n: { 0: [70, 45], 1: [290, 45], 2: [290, 170], 3: [70, 170] }, a: [['0', '1', 3], ['1', '2', 2], ['2', '3', 1], ['0', '2', 8], ['3', '0', 4]], dirigido: true };
export function floyd(): { d: number[][]; laminas: Lamina[] } {
  const d = Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => (i === j ? 0 : Infinity))), l: Lamina[] = [], ids = [0, 1, 2, 3]; for (const [a, b, p] of RUEDA.a) d[Number(a)][Number(b)] = Number(p);
  const foto = (k: number, cambia: string[], frase: string) => l.push({ html: red(RUEDA, { e: (x) => (Number(x) === k ? 'actual' : '') }) + rejilla(d.map((f) => f.map(d2)), (i, j) => (cambia.includes(`${i}${j}`) ? 'actual' : i === k || j === k ? 'celeste' : ''), { cab: ids, lado: ids, w: 48, h: 30 }), frase }); foto(-1, [], 'La fila es el inicio y la columna, el final. Al empezar, solo las aristas.');
  for (const k of ids) { const c: string[] = [], t: string[] = []; for (const i of ids) for (const j of ids) if (d[i][k] + d[k][j] < d[i][j]) { d[i][j] = d[i][k] + d[k][j]; c.push(`${i}${j}`); t.push(`${i}→${j} en ${d[i][j]}`); } foto(k, c, `Ahora se puede pasar por el ${k}. ${t.length ? `Mejoran: ${lista(t)}.` : 'No mejora nada.'}`); } return { d, laminas: l };
}
export const PLAZA = ['...........', '.......#...', '.......#...', '..A....#.B.', '.......#...', '...........', '...........'];
export function estrella(o: string): { vistas: number; largo: number; laminas: Lamina[] } {
  const m = PLAZA, A = [3, 2], B = [3, 9], h = (f: number, c: number) => (o === 'A*' ? Math.abs(f - B[0]) + Math.abs(c - B[1]) : 0), g: Record<string, number> = { [A.join()]: 0 }, p: Record<string, string> = {}, ab: [number, number, number[]][] = [[h(A[0], A[1]), 0, A]], ok: string[] = [], l: Lamina[] = [];
  while (ab.length) { ab.sort((x, y) => x[0] - y[0] || y[1] - x[1]); const [, d, [f, c]] = ab.shift()!, k = `${f},${c}`; if (ok.includes(k)) continue; ok.push(k); if (k === B.join()) break; for (const [x, y] of vecinas(7, 11, f, c)) { const q = `${x},${y}`; if (m[x][y] !== '#' && d + 1 < (g[q] ?? Infinity)) { g[q] = d + 1; p[q] = k; ab.push([d + 1 + h(x, y), d + 1, [x, y]]); } } }
  const cam: string[] = []; for (let k: string | undefined = B.join(); k; k = p[k]) cam.push(k);
  const foto = (n: number, frase: string, fin = false) => l.push({ html: rejilla(m.map((s) => [...s].map((x) => (x === 'A' || x === 'B' ? x : ''))), (i, j): Estado | 'muro' => { const k = `${i},${j}`, q = ok.indexOf(k); return m[i][j] === '#' ? 'muro' : fin && cam.includes(k) ? 'aviso' : m[i][j] !== '.' ? 'actual' : q >= 0 && q < n ? 'encontrado' : ''; }, { w: 38, h: 30 }), frase });
  foto(1, o === 'A*' ? 'A* prefiere las casillas que parecen ir hacia B.' : 'Dijkstra no sabe dónde está B: avanza hacia todos lados.'); const paso = Math.ceil(ok.length / 8); for (let n = paso; n < ok.length; n += paso) foto(n, `${n} casillas miradas.`); foto(ok.length, `Llega a B con ${ok.length} casillas miradas. El camino mide ${cam.length - 1}.`, true); return { vistas: ok.length, largo: cam.length - 1, laminas: l };
}
export const MUROS = ['..#..#', '#.#.#.', '####..', '..#.##', '#...#.'];
export function ceroUno(m = MUROS): { d: number[][]; laminas: Lamina[] } {
  const F = m.length, C = m[0].length, d = m.map((s) => [...s].map(() => Infinity)), q: [number, number][] = [[0, 0]], l: Lamina[] = []; d[0][0] = 0;
  while (q.length) { const [f, c] = q.shift()!; for (const [x, y] of vecinas(F, C, f, c)) { const w = m[x][y] === '#' ? 1 : 0; if (d[f][c] + w < d[x][y]) { d[x][y] = d[f][c] + w; if (w) q.push([x, y]); else q.unshift([x, y]); } } }
  const max = Math.max(...d.flat()); for (let t = -1; t <= max; t++) l.push({ html: rejilla(d.map((f) => f.map((x) => (x <= t ? x : ''))), (i, j) => (d[i][j] === t ? 'actual' : d[i][j] < t ? 'encontrado' : m[i][j] === '#' ? 'muro' : ''), { w: 50, h: 38 }), frase: t < 0 ? 'Lo claro son muros. Andar es gratis; romper un muro cuesta 1.' : t === 0 ? 'Sin romper nada se llega a estas.' : `Rompiendo ${t}, a estas.${d[F - 1][C - 1] === t ? ' La esquina de abajo a la derecha está entre ellas.' : ''}` }); return { d, laminas: l };
}
export const caminos: Record<string, Dibujo> = {
  'cam-mejora': { nombre: 'Mejorar una distancia', hace: mejora }, 'cam-dijkstra': { nombre: 'Dijkstra', etiqueta: 'Inicio', opciones: ['Desde el 0', 'Desde el 5'], hace: (o) => dijkstra(MAPA6, o.at(-1)!).laminas }, 'cam-monticulo': { nombre: 'Con un montículo', hace: monticulo },
  'cam-bellman': { nombre: 'Rondas', etiqueta: 'Grafo', opciones: ['Sin ciclo', 'Con ciclo'], hace: (o) => bellman(o).laminas }, 'cam-floyd': { nombre: 'Pasar por el medio', hace: () => floyd().laminas },
  'cam-estrella': { nombre: 'Con una pista', etiqueta: 'Algoritmo', opciones: ['A*', 'Dijkstra'], hace: (o) => estrella(o).laminas }, 'cam-cero-uno': { nombre: 'Romper muros', hace: () => ceroUno().laminas },
};
