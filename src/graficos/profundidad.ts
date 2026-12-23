// Gráficos de la sección 35: búsqueda en profundidad.
import { SIETE } from './anchura.ts';
import { fila, type Estado } from './arboles.ts';
import { CELESTE, svg, type Lamina } from './base.ts';
import { vecinas } from './grafos.ts';
import type { Dibujo } from './lineales.ts';
import { lista, red, rejilla, une, vecinos, type Red } from './red.ts';

const FUCSIA2 = '#ff7cc4';
export function dfs(g: Red, de: string, ve: { entra?: (x: string, camino: string[], de?: string) => void; sale?: (x: string, camino: string[]) => void } = {}): string[] {
  const v = vecinos(g), orden: string[] = [], c: string[] = [];
  const baja = (x: string, p?: string): void => { orden.push(x); c.push(x); ve.entra?.(x, [...c], p); for (const y of v[x]) if (!orden.includes(y)) baja(y, x); c.pop(); ve.sale?.(x, [...c]); }; baja(de); return orden;
}
function explora(o: string): Lamina[] {
  const de = o.at(-1)!, l: Lamina[] = [], hechos: string[] = [], n: Record<string, number> = {}; let k = 0;
  const foto = (x: string, c: string[], frase: string) => l.push({ html: red(SIETE, { e: (y) => (y === x ? 'actual' : c.includes(y) ? 'celeste' : hechos.includes(y) ? 'encontrado' : ''), marca: (y) => n[y] ?? '', a: (i) => (c.slice(1).some((y, j) => une(SIETE, c[j], y) === i) ? CELESTE : '') }) + fila('camino', c), frase });
  dfs(SIETE, de, { entra: (x, c, p) => { n[x] = ++k; foto(x, c, p === undefined ? `Se entra en el ${x}, el primero.` : `Del ${p} se baja al ${x}, su primer vecino sin visitar.`); }, sale: (x, c) => { hechos.push(x); if (c.length) foto(c.at(-1)!, c, `En el ${x} no queda nada por ver. Se vuelve al ${c.at(-1)}.`); else l.push({ html: red(SIETE, { e: () => 'encontrado', marca: (y) => n[y] }) + fila('camino', []), frase: `Se ha vuelto al principio y no queda nada. Orden: ${Object.keys(n).sort((a, b) => n[a] - n[b]).join(', ')}.` }); } }); return l;
}
export function conPila(g: Red, de: string): { orden: string[]; laminas: Lamina[] } {
  const v = vecinos(g), pila = [de], orden: string[] = [], l: Lamina[] = []; const foto = (x: string, frase: string) => l.push({ html: red(g, { e: (y) => (y === x ? 'actual' : orden.includes(y) ? 'encontrado' : pila.includes(y) ? 'celeste' : '') }) + fila('pila (se saca por la derecha)', pila) + fila('orden', orden), frase }); foto('', `El ${de} entra en la pila.`);
  while (pila.length) { const x = pila.pop()!; if (orden.includes(x)) { foto(x, `Sale el ${x}, pero ya estaba visitado: se descarta.`); continue; } orden.push(x); const n = v[x].filter((y) => !orden.includes(y)).reverse(); pila.push(...n); foto(x, `Sale el ${x} y se visita. ${n.length ? `Entran al revés sus vecinos sin visitar: ${lista(n)}.` : 'No mete a nadie.'}`); }
  return { orden, laminas: l };
}
export const TROZOS: Red = { n: { 0: [50, 50], 1: [130, 110], 2: [50, 170], 3: [130, 200], 4: [220, 50], 5: [290, 120], 6: [220, 180], 7: [380, 60], 8: [380, 180] }, a: [['0', '1'], ['0', '2'], ['1', '2'], ['2', '3'], ['4', '5'], ['5', '6']] };
export function trozos(): { laminas: Lamina[]; g: Record<string, number> } {
  const g: Record<string, number> = {}, E: Estado[] = ['encontrado', 'celeste', 'aviso', 'otro'], l: Lamina[] = [{ html: red(TROZOS), frase: 'Nueve nodos. ¿Cuántos grupos hay?' }]; let k = 0;
  for (const x of Object.keys(TROZOS.n)) { if (g[x] !== undefined) continue; const xs = dfs(TROZOS, x); xs.forEach((y) => (g[y] = k)); l.push({ html: red(TROZOS, { e: (y) => (y === x ? 'actual' : g[y] !== undefined ? E[g[y]] : ''), marca: (y) => (g[y] === undefined ? '' : `g${g[y]}`) }), frase: `El ${x} no tiene grupo. ${xs.length > 1 ? `Desde él se llega a ${lista(xs.slice(1))}: es` : 'No llega a nadie más: es él solo,'} el grupo ${k}.` }); k++; }
  l.push({ html: red(TROZOS, { e: (y) => E[g[y]], marca: (y) => `g${g[y]}` }), frase: `Se ha empezado ${k} veces: hay ${k} grupos.` }); return { laminas: l, g };
}
const CIC: Red = { n: { A: [60, 60], B: [180, 60], C: [300, 60], D: [180, 170], E: [300, 170] }, a: [['A', 'B'], ['B', 'C'], ['B', 'D'], ['D', 'E'], ['C', 'E'], ['E', 'B']], dirigido: true };
export function ciclo(o: string): { hay: boolean; laminas: Lamina[] } {
  const g: Red = o === 'Con ciclo' ? CIC : { ...CIC, a: CIC.a.slice(0, 5) }, v = vecinos(g), en: string[] = [], fin: string[] = [], l: Lamina[] = []; let hay = false;
  const foto = (x: string, frase: string, k = -1) => l.push({ html: red(g, { e: (y) => (y === x ? 'actual' : en.includes(y) ? 'celeste' : fin.includes(y) ? 'encontrado' : ''), a: (i) => (i === k ? FUCSIA2 : '') }) + fila('en marcha', en) + fila('terminados', fin), frase });
  const baja = (x: string): boolean => { en.push(x); foto(x, `Se entra en ${x}: queda en marcha.`); for (const y of v[x]) { if (en.includes(y)) { foto(x, `${x} apunta a ${y}, que está en marcha: se ha cerrado un ciclo.`, une(g, x, y)); return true; } if (fin.includes(y)) { foto(x, `${x} apunta a ${y}, que ya terminó: no es un ciclo.`, une(g, x, y)); continue; } if (baja(y)) return true; } en.pop(); fin.push(x); foto('', `${x} no tiene más flechas: terminado.`); return false; };
  hay = baja('A'); return { hay, laminas: l };
}
export const ARBOL: Red = { n: { 0: [215, 38], 1: [120, 95], 2: [320, 95], 3: [60, 165], 4: [180, 165], 5: [320, 165] }, a: [['0', '1'], ['0', '2'], ['1', '3'], ['1', '4'], ['2', '5']], dirigido: true };
export function tiempos(): { laminas: Lamina[]; en: Record<string, number>; sa: Record<string, number> } {
  const en: Record<string, number> = {}, sa: Record<string, number> = {}, l: Lamina[] = []; let t = 0;
  const barras = () => svg('0 0 430 118', Array.from({ length: 12 }, (_, i) => `<text x="${47 + i * 32}" y="8" font-size="11" fill="${CELESTE}">${i + 1}</text>`).join('') + Object.keys(en).map((x) => { const f = Number(x), y = 18 + f * 16.5, a = 32 + (en[x] - 1) * 32, b = 32 + (sa[x] ?? t) * 32; return `<text x="14" y="${y + 6}" font-size="13" fill="#fff">${x}</text><rect x="${a}" y="${y}" width="${b - a}" height="12" fill="${sa[x] ? '#00e676' : CELESTE}"/>`; }).join(''), 'mapa');
  const foto = (x: string, frase: string) => l.push({ html: red(ARBOL, { e: (y) => (y === x ? 'actual' : sa[y] ? 'encontrado' : en[y] ? 'celeste' : ''), marca: (y) => (en[y] ? `${en[y]}/${sa[y] ?? '?'}` : '') }) + barras(), frase });
  dfs(ARBOL, '0', { entra: (x) => { en[x] = ++t; foto(x, `Se entra en el ${x}: el reloj marca ${t}.`); }, sale: (x) => { sa[x] = ++t; foto(x, `Se sale del ${x}: el reloj marca ${t}.${x === '0' ? ' La barra de cada nodo contiene las de todos los que cuelgan de él.' : ''}`); } }); return { laminas: l, en, sa };
}
export const ISLAS = ['##..#', '#...#', '..#..', '##.##'];
export function islas(m: string[]): { cuantas: number; laminas: Lamina[] } {
  const n: Record<string, number> = {}, l: Lamina[] = []; let k = 0;
  const foto = (f: number, c: number, frase: string) => l.push({ html: rejilla(m.map((s, i) => [...s].map((_, j) => n[`${i},${j}`] ?? '')), (i, j) => (i === f && j === c ? 'actual' : n[`${i},${j}`] ? (['encontrado', 'aviso', 'otro', 'celeste', 'encontrado'] as Estado[])[(n[`${i},${j}`] - 1) % 5] : m[i][j] === '#' ? 'muro' : 'fuera'), { w: 50, h: 40 }), frase }); foto(-1, -1, 'Lo claro es tierra. ¿Cuántas islas hay?');
  const baja = (f: number, c: number, nueva: boolean) => { n[`${f},${c}`] = k; foto(f, c, nueva ? `Tierra sin número en la fila ${f}, columna ${c}: empieza la isla ${k}.` : `Se extiende a la fila ${f}, columna ${c}.`); for (const [x, y] of vecinas(m.length, m[0].length, f, c)) if (m[x][y] === '#' && !n[`${x},${y}`]) baja(x, y, false); };
  m.forEach((s, i) => [...s].forEach((x, j) => { if (x === '#' && !n[`${i},${j}`]) { k++; baja(i, j, true); } })); foto(-1, -1, `Se ha empezado ${k} veces: ${k} islas.`); return { cuantas: k, laminas: l };
}
const CAMPO = ['......', '.##.#.', '......', '.#.##.', '......'];
export function compara(como: string): { vistas: number; pasos: number; laminas: Lamina[] } {
  const m = CAMPO, fin = '2,3', p: Record<string, string> = {}, orden: string[] = [], junta: [number, number, string][] = [[0, 0, '']], marcado = new Set(['0,0']), prof = como === 'Profundidad';
  while (junta.length) { const [f, c, de] = prof ? junta.pop()! : junta.shift()!, k = `${f},${c}`; if (orden.includes(k)) continue; orden.push(k); p[k] = de; if (k === fin) break; const v = vecinas(5, 6, f, c).filter(([x, y]) => m[x][y] !== '#'); for (const [x, y] of prof ? v.reverse() : v) { const q = `${x},${y}`; if (prof ? !orden.includes(q) : !marcado.has(q)) { marcado.add(q); junta.push([x, y, k]); } } }
  const cam = new Set<string>(); for (let k = fin; k; k = p[k]) cam.add(k); const l: Lamina[] = [];
  const foto = (n: number, frase: string, ver = false) => l.push({ html: rejilla(m.map((s, i) => [...s].map((_, j) => { const q = orden.indexOf(`${i},${j}`); return q >= 0 && q < n ? q + 1 : `${i},${j}` === fin ? 'E' : ''; })), (i, j) => { const k = `${i},${j}`, q = orden.indexOf(k); return m[i][j] === '#' ? 'muro' : ver && cam.has(k) ? 'aviso' : q === n - 1 ? 'actual' : q >= 0 && q < n ? 'encontrado' : k === fin ? 'otro' : ''; }, { w: 44 }), frase });
  for (let n = 1; n <= orden.length; n++) foto(n, n === 1 ? 'Desde la esquina hasta la E. El número es el orden de visita.' : `Casilla ${n} visitada.`); foto(orden.length, `Ha visitado ${orden.length} casillas, y su camino mide ${cam.size - 1} pasos.${prof ? ' No es el más corto.' : ' Es el más corto.'}`, true);
  return { vistas: orden.length, pasos: cam.size - 1, laminas: l };
}
export const profundidad: Record<string, Dibujo> = {
  'dfs-explora': { nombre: 'El explorador', etiqueta: 'Inicio', opciones: ['Desde el 0', 'Desde el 3'], hace: explora }, 'dfs-pila': { nombre: 'Con una pila', hace: () => conPila(SIETE, '0').laminas }, 'dfs-componentes': { nombre: 'Componentes', hace: () => trozos().laminas },
  'dfs-ciclo': { nombre: 'Buscar un ciclo', etiqueta: 'Grafo', opciones: ['Con ciclo', 'Sin ciclo'], hace: (o) => ciclo(o).laminas }, 'dfs-tiempos': { nombre: 'El reloj', hace: () => tiempos().laminas }, 'dfs-islas': { nombre: 'Contar islas', hace: () => islas(ISLAS).laminas },
  'dfs-compara': { nombre: 'El mismo mapa, dos búsquedas', etiqueta: 'Búsqueda', opciones: ['Anchura', 'Profundidad'], hace: (o) => compara(o).laminas },
};
