// Gráficos de la sección 34: búsqueda en anchura.
import { fila, operacion, type Estado } from './arboles.ts';
import { CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import { vecinas } from './grafos.ts';
import type { Dibujo } from './lineales.ts';
import { lista, red, rejilla, une, vecinos, type Red } from './red.ts';

export const SIETE: Red = { n: { 0: [50, 110], 2: [150, 45], 4: [150, 175], 3: [260, 45], 1: [260, 175], 5: [370, 45], 6: [370, 175] }, a: [['0', '2'], ['0', '4'], ['2', '3'], ['4', '3'], ['4', '1'], ['3', '5'], ['1', '6']] };
export interface Paso { nodo: string; nuevos: string[]; cola: string[]; vistos: string[] }
export function bfs(g: Red, de: string[]): { dist: Record<string, number>; padre: Record<string, string>; orden: string[]; pasos: Paso[] } {
  const v = vecinos(g), dist: Record<string, number> = {}, padre: Record<string, string> = {}, cola = [...de], orden: string[] = [], pasos: Paso[] = []; for (const x of de) dist[x] = 0;
  while (cola.length) { const x = cola.shift()!, nuevos: string[] = []; orden.push(x); for (const y of v[x]) if (dist[y] === undefined) { dist[y] = dist[x] + 1; padre[y] = x; cola.push(y); nuevos.push(y); } pasos.push({ nodo: x, nuevos, cola: [...cola], vistos: Object.keys(dist) }); }
  return { dist, padre, orden, pasos };
}
export function camino(padre: Record<string, string>, b: string): string[] { const r = [b]; while (padre[r[0]] !== undefined) r.unshift(padre[r[0]]); return r; }
function onda(o: string): Lamina[] {
  const de = o.at(-1)!, { dist } = bfs(SIETE, [de]), max = Math.max(...Object.values(dist)), l: Lamina[] = [];
  for (let d = 0; d <= max; d++) { const capa = Object.keys(dist).filter((x) => dist[x] === d); l.push({ html: operacion(`distancia ${d}`) + red(SIETE, { e: (x) => (dist[x] === d ? 'actual' : dist[x] < d ? 'encontrado' : ''), marca: (x) => (dist[x] <= d ? dist[x] : '') }), frase: d ? `A ${d} ${d === 1 ? 'paso' : 'pasos'}: ${lista(capa)}. Son los vecinos nuevos de la capa anterior.` : `Se empieza en el ${de}. Está a 0 pasos de sí mismo.` }); }
  l.push({ html: operacion('final') + red(SIETE, { e: () => 'encontrado', marca: (x) => dist[x] }), frase: 'Cada nodo tiene su distancia: el menor número de pasos desde el inicio.' }); return l;
}
function cola(): Lamina[] {
  const { pasos, orden } = bfs(SIETE, ['0']), l: Lamina[] = [{ html: red(SIETE, { e: (x) => (x === '0' ? 'celeste' : '') }) + fila('cola', ['0']) + fila('orden', []), frase: 'El 0 entra en la cola y se marca como visto.' }];
  pasos.forEach((p, i) => l.push({ html: red(SIETE, { e: (x) => (x === p.nodo ? 'actual' : p.cola.includes(x) ? 'celeste' : orden.slice(0, i).includes(x) ? 'encontrado' : ''), a: (k) => (p.nuevos.some((y) => une(SIETE, p.nodo, y) === k) ? CELESTE : '') }) + fila('cola', p.cola) + fila('orden', orden.slice(0, i + 1)), frase: `Sale el ${p.nodo}. ${p.nuevos.length ? `Entran sus vecinos sin ver: ${lista(p.nuevos)}.` : 'Todos sus vecinos ya estaban vistos: no entra nadie.'}` }));
  l.push({ html: red(SIETE, { e: () => 'encontrado' }) + fila('cola', []) + fila('orden', orden), frase: 'La cola está vacía: se ha terminado.' }); return l;
}
function regreso(o: string): Lamina[] {
  const [a, b] = o.split(' a '), { padre, dist } = bfs(SIETE, [a]), c = camino(padre, b), de = Object.entries(padre).map(([y, x]) => une(SIETE, x, y)), l: Lamina[] = [{ html: red(SIETE, { e: (x) => (x === a ? 'actual' : ''), marca: (x) => (padre[x] === undefined ? '' : `←${padre[x]}`), a: (i) => (de.includes(i) ? CELESTE : '') }), frase: `Al recorrer desde el ${a}, cada nodo apunta quién lo descubrió. Al ${b} lo descubrió el ${padre[b]}.` }];
  for (let i = c.length - 1; i >= 0; i--) { const hecho = c.slice(i); l.push({ html: red(SIETE, { e: (x) => (x === c[i] ? 'actual' : hecho.includes(x) ? 'encontrado' : ''), marca: (x) => (padre[x] === undefined ? '' : `←${padre[x]}`), a: (k) => (hecho.slice(1).some((y, j) => une(SIETE, hecho[j], y) === k) ? LIMA : '') }) + fila('camino', [...hecho].reverse()), frase: i === c.length - 1 ? `Se empieza por el final, el ${b}.` : i ? `De ahí, a quien lo descubrió: el ${c[i]}.` : `Y se llega al ${a}. Al derecho: ${c.join(', ')}. Son ${dist[b]} pasos.` }); }
  return l;
}
export const MAPA = ['..#...', '.#..#.', '...#..', '.#.#..', '...#..'], CERRADO = ['..#...', '.##.#.', '...#..', '.#.#..', '...#..'];
export function pasea(m: string[], de: [number, number][]): { d: (number | undefined)[][]; de: Record<string, string> } {
  const d: (number | undefined)[][] = m.map((f) => Array(f.length).fill(undefined)), p: Record<string, string> = {}, c = [...de]; for (const [f, k] of de) d[f][k] = 0;
  for (const [f, k] of c) for (const [x, y] of vecinas(m.length, m[0].length, f, k)) if (m[x][y] !== '#' && d[x][y] === undefined) { d[x][y] = d[f][k]! + 1; p[`${x},${y}`] = `${f},${k}`; c.push([x, y]); } return { d, de: p };
}
const pinta = (m: string[], d: (number | undefined)[][], t: number, e: (f: number, c: number) => Estado | undefined = () => undefined, w = 44) => rejilla(m.map((f, i) => [...f].map((_, j) => (d[i][j] !== undefined && d[i][j]! <= t ? d[i][j]! : ''))), (f, c) => (m[f][c] === '#' ? 'muro' : (e(f, c) ?? (d[f][c] === t ? 'actual' : d[f][c] !== undefined && d[f][c]! < t ? 'encontrado' : ''))), { w });
function laberinto(o: string): Lamina[] {
  const m = o === 'Con salida' ? MAPA : CERRADO, { d, de } = pasea(m, [[0, 0]]), F = m.length - 1, C = m[0].length - 1, fin = d[F][C], max = Math.max(...d.flat().map((x) => x ?? 0)), l: Lamina[] = [];
  for (let t = 0; t <= (fin ?? max); t++) l.push({ html: pinta(m, d, t), frase: t ? `Casillas a ${t} ${t === 1 ? 'paso' : 'pasos'}.${t === fin ? ' Entre ellas está la salida.' : ''}` : 'Desde arriba a la izquierda hasta abajo a la derecha. Lo morado claro son muros.' });
  if (fin === undefined) { l.push({ html: pinta(m, d, max + 1), frase: 'La cola se ha vaciado sin tocar la salida: no hay camino.' }); return l; }
  const s = new Set<string>(); for (let x: string | undefined = `${F},${C}`; x; x = de[x]) s.add(x);
  l.push({ html: pinta(m, d, fin, (f, c) => (s.has(`${f},${c}`) ? 'aviso' : undefined)), frase: `El camino más corto: ${fin} pasos. En línea recta, sin muros, serían ${F + C}.` }); return l;
}
const PLANO = ['.......', '..##...', '.......', '...##..', '.......'];
function varios(o: string): Lamina[] {
  const de: [number, number][] = o === 'Uno' ? [[0, 0]] : [[0, 0], [1, 6], [4, 2]], { d } = pasea(PLANO, de), max = Math.max(...d.flat().map((x) => x ?? 0)), l: Lamina[] = [];
  for (let t = 0; t <= max; t++) l.push({ html: pinta(PLANO, d, t, undefined, 42), frase: t ? `Minuto ${t}.${t === max ? ` Ya no queda ninguna casilla: el fuego ha tardado ${max} minutos.` : ''}` : o === 'Uno' ? 'Un solo fuego, en la esquina.' : 'Tres fuegos a la vez. Los tres entran en la cola al empezar, con distancia 0.' }); return l;
}
type Jarras = [number, number]; const QUE = ['llenar la de 3', 'llenar la de 5', 'vaciar la de 3', 'vaciar la de 5', 'pasar de la de 3 a la de 5', 'pasar de la de 5 a la de 3'];
export function jarras(A: number, B: number, meta: number): { pasos: { s: Jarras; que: string }[]; vistos: number } {
  const p = new Map<string, { de: string; que: string }>([['0,0', { de: '', que: '' }]]), c: Jarras[] = [[0, 0]];
  for (const [a, b] of c) { if (a === meta || b === meta) { const r: { s: Jarras; que: string }[] = []; for (let k = `${a},${b}`; k; k = p.get(k)!.de) r.unshift({ s: k.split(',').map(Number) as Jarras, que: p.get(k)!.que }); return { pasos: r, vistos: p.size }; } const x = Math.min(a, B - b), y = Math.min(b, A - a); ([[A, b], [a, B], [0, b], [a, 0], [a - x, b + x], [a + y, b - y]] as Jarras[]).forEach((s, i) => { if (!p.has(s.join())) { p.set(s.join(), { de: `${a},${b}`, que: QUE[i] }); c.push(s); } }); }
  return { pasos: [], vistos: p.size };
}
function jarra(): Lamina[] {
  const { pasos } = jarras(3, 5, 4), J = (x: number, cap: number, n: number) => `<rect x="${x}" y="${180 - cap * 30}" width="80" height="${cap * 30}" fill="#1f1433"/><rect x="${x}" y="${180 - n * 30}" width="80" height="${n * 30}" fill="${CELESTE}"/>${Array.from({ length: cap }, (_, i) => `<path d="M${x} ${180 - i * 30}h12" stroke="${VIOLETA}" stroke-width="2"/>`).join('')}<path d="M${x} ${180 - cap * 30}V180H${x + 80}V${180 - cap * 30}" fill="none" stroke="${VIOLETA}" stroke-width="4"/><text x="${x + 40}" y="200" font-size="15" fill="#fff">${n} de ${cap}</text>`;
  return pasos.map(({ s, que }, i) => ({ html: operacion(`estado (${s.join(', ')})`) + svg('0 0 430 214', J(100, 3, s[0]) + J(250, 5, s[1]), 'mapa'), frase: i === 0 ? 'Una jarra de 3 litros y otra de 5, vacías. Hay que conseguir 4 litros.' : `Paso ${i}: ${que}.${i === pasos.length - 1 ? ' Hay 4 litros. No se puede en menos pasos.' : ''}` }));
}
export function ondas(dos: boolean): { laminas: Lamina[]; vistas: number } {
  const m = Array(9).fill('.'.repeat(13)) as string[], a: [number, number] = [4, 3], b: [number, number] = [4, 9], da = pasea(m, [a]).d, db = pasea(m, [b]).d, D = da[b[0]][b[1]]!, l: Lamina[] = []; let vistas = 0;
  const f = (ra: number, rb: number, frase: string) => { vistas = da.flat().filter((x, i) => x! <= ra || db.flat()[i]! <= rb).length; l.push({ html: rejilla(m.map((s, i) => [...s].map((_, j) => (i === a[0] && j === a[1] ? 'A' : i === b[0] && j === b[1] ? 'B' : ''))), (i, j) => ((i === a[0] && j === a[1]) || (i === b[0] && j === b[1]) ? 'actual' : da[i][j]! <= ra ? 'encontrado' : db[i][j]! <= rb ? 'celeste' : ''), { w: 31, h: 26 }), frase: frase.replace('#', String(vistas)) }); };
  f(0, 0, 'De A a B, en un tablero sin muros.'); if (dos) for (let r = 1; r <= D / 2; r++) { f(r, r - 1, `La onda de A avanza hasta ${r}.`); f(r, r, r === D / 2 ? 'La de B también, y se tocan. Han visto # casillas entre las dos.' : `Y la de B, hasta ${r}.`); } else for (let r = 1; r <= D; r++) f(r, 0, r === D ? 'La onda toca B. Ha visto # casillas.' : `La onda de A avanza hasta ${r}.`);
  return { laminas: l, vistas };
}
export const anchura: Record<string, Dibujo> = {
  'bfs-onda': { nombre: 'La onda', etiqueta: 'Inicio', opciones: ['Desde el 0', 'Desde el 3'], hace: onda }, 'bfs-cola': { nombre: 'La cola por dentro', hace: cola }, 'bfs-camino': { nombre: 'Volver por donde se vino', etiqueta: 'Camino', opciones: ['0 a 5', '5 a 6'], hace: regreso },
  'bfs-laberinto': { nombre: 'Un laberinto', etiqueta: 'Mapa', opciones: ['Con salida', 'Sin salida'], hace: laberinto }, 'bfs-varios': { nombre: 'Varios fuegos', etiqueta: 'Orígenes', opciones: ['Tres', 'Uno'], hace: varios }, 'bfs-jarras': { nombre: 'Dos jarras', hace: jarra },
  'bfs-dos-ondas': { nombre: 'Una onda o dos', etiqueta: 'Ondas', opciones: ['Dos', 'Una'], hace: (o) => ondas(o === 'Dos').laminas },
};
