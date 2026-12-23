// Gráficos de la sección 39: conectividad avanzada.
import { fila, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, type Lamina } from './base.ts';
import { alcanza } from './grafos.ts';
import type { Dibujo } from './lineales.ts';
import { GRIS, lista, red, vecinos, type Red } from './red.ts';

const ROSA = '#ff7cc4', GR: Estado[] = ['encontrado', 'celeste', 'aviso', 'otro'];
export const IDA: Red = { n: { 0: [50, 50], 1: [160, 50], 2: [50, 170], 3: [160, 170], 4: [270, 50], 5: [270, 170], 6: [380, 170], 7: [380, 50] }, a: [['0', '1'], ['1', '2'], ['2', '0'], ['2', '3'], ['1', '4'], ['3', '4'], ['4', '5'], ['5', '3'], ['5', '6'], ['6', '7'], ['7', '6']], dirigido: true };
const vuelta = (g: Red): Red => ({ ...g, a: g.a.map(([a, b]) => [b, a]) });
const lets = (xs: string[]) => lista([...xs].sort());
function fuertes(): Lamina[] {
  const g = IDA, a = alcanza(g, '0'), v = alcanza(vuelta(g), '0'), l: Lamina[] = [{ html: red(g), frase: 'Calles de un solo sentido. ¿Entre qué cruces se puede ir y también volver?' }, { html: red(g, { e: (x) => (x === '0' ? 'actual' : a.includes(x) ? 'encontrado' : '') }), frase: 'Desde el 0 se llega a todos.' }, { html: red(g, { e: (x) => (x === '0' ? 'actual' : v.includes(x) ? 'celeste' : 'fuera') }), frase: `Pero al 0 solo llegan ${lets(v.filter((x) => x !== '0'))}.` }];
  l.push({ html: red(g, { e: (x) => GR[{ 0: 0, 1: 0, 2: 0, 3: 1, 4: 1, 5: 1, 6: 2, 7: 2 }[x]!] }), frase: 'Tres grupos: dentro de cada uno se va y se vuelve. Entre grupos, solo se va.' }); return l;
}
export function kosaraju(): { grupo: Record<string, number>; laminas: Lamina[] } {
  const g = IDA, r = vuelta(g), v = vecinos(g), w = vecinos(r), vis = new Set<string>(), sale: string[] = [], grupo: Record<string, number> = {}, l: Lamina[] = [];
  const f1 = (x: string): void => { vis.add(x); for (const y of v[x]) if (!vis.has(y)) f1(y); sale.push(x); l.push({ html: red(g, { e: (y) => (y === x ? 'actual' : sale.includes(y) ? 'encontrado' : vis.has(y) ? 'celeste' : '') }) + fila('orden de salida', sale), frase: `Primera pasada. Se sale del ${x} y se apunta.` }); };
  for (const x of Object.keys(g.n)) if (!vis.has(x)) f1(x); const orden = [...sale].reverse(); l.push({ html: red(r) + fila('por orden, del último al primero', orden), frase: 'Se da la vuelta a todas las flechas. Se empezará por el último que salió.' });
  let k = 0; for (const x of orden) { if (grupo[x] !== undefined) continue; const xs: string[] = [], f2 = (y: string): void => { grupo[y] = k; xs.push(y); for (const z of w[y]) if (grupo[z] === undefined) f2(z); }; f2(x); l.push({ html: red(r, { e: (y) => (grupo[y] === undefined ? '' : GR[grupo[y]]) }) + fila('por orden, del último al primero', orden, (i) => (orden[i] === x ? 'actual' : '')), frase: `Segunda pasada, desde el ${x}: se llega a ${lets(xs)}. Es el grupo ${k}.` }); k++; }
  return { grupo, laminas: l };
}
export function tarjan(): { grupo: Record<string, number>; laminas: Lamina[] } {
  const g = IDA, v = vecinos(g), en: Record<string, number> = {}, bajo: Record<string, number> = {}, pila: string[] = [], grupo: Record<string, number> = {}, l: Lamina[] = []; let t = 0, k = 0;
  const foto = (x: string, frase: string, sac: string[] = []) => l.push({ html: red(g, { marca: (y) => (en[y] ? `${en[y]}/${bajo[y]}` : ''), e: (y) => (sac.includes(y) || grupo[y] !== undefined ? GR[grupo[y]] : y === x ? 'actual' : ''), a: () => '' }) + fila('pila', pila), frase });
  const baja = (x: string): void => { en[x] = bajo[x] = ++t; pila.push(x); foto(x, `Se entra en el ${x}, con el número ${t}. A la pila.`); for (const y of v[x]) { if (!en[y]) { baja(y); if (bajo[y] < bajo[x]) { bajo[x] = bajo[y]; foto(x, `Al volver al ${x}: desde el ${y} se llegaba al ${bajo[y]}. Se copia.`); } } else if (grupo[y] === undefined && en[y] < bajo[x]) { bajo[x] = en[y]; foto(x, `El ${x} apunta al ${y}, que sigue en la pila: puede volver al número ${en[y]}.`); } } if (bajo[x] === en[x]) { const s: string[] = []; for (;;) { const y = pila.pop()!; grupo[y] = k; s.push(y); if (y === x) break; } foto(x, `En el ${x} los dos números son iguales: es el principio de un grupo. Salen de la pila ${lets(s)}.`, s); k++; } };
  for (const x of Object.keys(g.n)) if (!en[x]) baja(x); return { grupo, laminas: l };
}
export const RED7: Red = { n: { 0: [45, 50], 1: [140, 110], 2: [45, 170], 3: [235, 110], 4: [330, 50], 5: [330, 170], 6: [405, 110] }, a: [['0', '1'], ['0', '2'], ['1', '2'], ['1', '3'], ['3', '4'], ['3', '5'], ['4', '5'], ['5', '6']] };
export function puentes(): { hay: string[]; laminas: Lamina[] } {
  const g = RED7, v = vecinos(g), en: Record<string, number> = {}, bajo: Record<string, number> = {}, hay: string[] = [], l: Lamina[] = []; let t = 0; const es = (i: number) => hay.includes([g.a[i][0], g.a[i][1]].join('-'));
  const foto = (x: string, frase: string, m: [string, string] | null = null) => l.push({ html: red(g, { marca: (y) => (en[y] ? `${en[y]}/${bajo[y]}` : ''), e: (y) => (y === x ? 'actual' : en[y] ? 'encontrado' : ''), a: (i) => (es(i) ? ROSA : m && g.a[i].slice(0, 2).includes(m[0]) && g.a[i].slice(0, 2).includes(m[1]) ? AMARILLO : '') }), frase });
  const baja = (x: string, p: string): void => { en[x] = bajo[x] = ++t; foto(x, `Se entra en el ${x}: número ${t}.`); for (const y of v[x]) { if (y === p) continue; if (en[y]) { if (en[y] < bajo[x]) { bajo[x] = en[y]; foto(x, `Del ${x} hay otra arista al ${y}, ya visto: puede subir hasta el ${en[y]}.`, [x, y]); } continue; } baja(y, x); bajo[x] = Math.min(bajo[x], bajo[y]); if (bajo[y] > en[x]) { hay.push([x, y].sort().join('-')); foto(x, `Desde el ${y} no se sube más arriba del ${bajo[y]}, y el ${x} es el ${en[x]}. La arista ${x}-${y} es un puente.`); } else foto(x, `Desde el ${y} se sube hasta el ${bajo[y]}: hay otro camino. ${x}-${y} no es un puente.`, [x, y]); } };
  baja('0', ''); foto('', `Puentes: ${lista([...hay].sort())}. Si se corta uno, la red se parte.`); return { hay: hay.sort(), laminas: l };
}
export function trozosSin(g: Red, q: string): string[][] { const s: Red = { n: Object.fromEntries(Object.entries(g.n).filter(([x]) => x !== q)), a: g.a.filter((a) => a[0] !== q && a[1] !== q) }, r: string[][] = []; for (const x of Object.keys(s.n)) if (!r.flat().includes(x)) r.push(alcanza(s, x)); return r; }
function quitar(o: string): Lamina[] {
  const q = o.at(-1)!, t = trozosSin(RED7, q); return [{ html: red(RED7, { e: (x) => (x === q ? 'otro' : '') }), frase: `¿Qué pasa si se estropea el ${q}?` }, { html: red(RED7, { e: (x) => (x === q ? 'fuera' : GR[t.findIndex((c) => c.includes(x))]), a: (i) => (RED7.a[i].slice(0, 2).includes(q) ? GRIS : '') }), frase: t.length > 1 ? `Quedan ${t.length} trozos separados. El ${q} es un punto de articulación.` : `Todo lo demás sigue unido. El ${q} no es un punto de articulación.` }];
}
function condensado(): Lamina[] {
  const G: Record<string, number> = { 0: 0, 1: 0, 2: 0, 3: 1, 4: 1, 5: 1, 6: 2, 7: 2 }, entre = (i: number) => G[IDA.a[i][0]] !== G[IDA.a[i][1]], D: Red = { n: { '0 1 2': [80, 60], '3 4 5': [215, 60], '6 7': [350, 60] }, a: [['0 1 2', '3 4 5'], ['3 4 5', '6 7']], dirigido: true };
  return [{ html: red(IDA, { e: (x) => GR[G[x]] }), frase: 'Los tres grupos, cada uno de un color.' }, { html: red(IDA, { e: (x) => GR[G[x]], a: (i) => (entre(i) ? CELESTE : GRIS) }), frase: 'Las flechas de dentro sobran. Importan las que van de un grupo a otro: hay tres.' }, { html: red(D, { r: 34, alto: 125, e: (x) => GR[Object.keys(D.n).indexOf(x)] }), frase: 'Cada grupo es ahora un solo nodo. Dos flechas iban al mismo sitio: queda una. Y no hay ciclos.' }];
}
export const conectividad: Record<string, Dibujo> = {
  'con-fuertes': { nombre: 'Ir y volver', hace: fuertes }, 'con-kosaraju': { nombre: 'Kosaraju', hace: () => kosaraju().laminas }, 'con-tarjan': { nombre: 'Tarjan', hace: () => tarjan().laminas }, 'con-puentes': { nombre: 'Buscar puentes', hace: () => puentes().laminas },
  'con-quitar': { nombre: 'Quitar un nodo', etiqueta: 'Avería', opciones: ['Quitar el 1', 'Quitar el 4', 'Quitar el 5'], hace: quitar }, 'con-condensado': { nombre: 'Un nodo por grupo', hace: condensado },
};
