// Gráficos de la sección 33: qué es un grafo y cómo se guarda.
import { operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, red, rejilla, une, vecinos, type Red } from './red.ts';

export const CIUDADES: Red = { n: { A: [60, 60], B: [180, 34], C: [150, 150], D: [290, 80], E: [370, 160], F: [250, 200] }, a: [['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'D'], ['C', 'F'], ['D', 'E'], ['D', 'F']] };
const de = (xs: string[], e: Estado) => (v: string): Estado => (xs.includes(v) ? e : '');
const camino = (g: Red, xs: string[]) => { const s = new Set(xs.slice(1).map((x, i) => une(g, xs[i], x))); return (c: string) => (i: number) => (s.has(i) ? c : ''); };
function partes(): Lamina[] {
  const g = CIUDADES, f = (frase: string, o = {}): Lamina => ({ html: red(g, o), frase });
  return [f('Seis ciudades y siete carreteras. Cada ciudad es un nodo, y cada carretera, una arista.'), f('Los vecinos de B son los que tienen una arista con él: A, C y D.', { e: (v: string) => (v === 'B' ? 'actual' : de(['A', 'C', 'D'], 'celeste')(v)) }), f('El grado de un nodo es cuántas aristas tiene. El de B es 3, y el de E, 1.', { marca: (v: string) => vecinos(g)[v].length }), f('A, B, D, E es un camino: tres aristas seguidas.', { e: de(['A', 'B', 'D', 'E'], 'encontrado'), a: camino(g, ['A', 'B', 'D', 'E'])(LIMA) }), f('A, B, C y vuelta a A: un ciclo. En un árbol no podría haberlo.', { e: de(['A', 'B', 'C'], 'aviso'), a: camino(g, ['A', 'B', 'C', 'A'])(AMARILLO) })];
}
const SIGUE: Red = { n: { A: [60, 60], B: [190, 40], C: [190, 170], D: [330, 60], E: [330, 180] }, a: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['B', 'D'], ['D', 'E'], ['E', 'D']] };
export function alcanza(g: Red, de0: string): string[] { const v = vecinos(g), r = [de0]; for (const x of r) for (const y of v[x]) if (!r.includes(y)) r.push(y); return r.sort(); }
function sentido(o: string): Lamina[] {
  const g: Red = o === 'Dirigido' ? { ...SIGUE, dirigido: true } : { ...SIGUE, a: SIGUE.a.slice(0, 5) }, l: Lamina[] = [{ html: red(g), frase: g.dirigido ? 'Cada flecha es «sigue a». A sigue a B, pero B no sigue a A.' : 'Amistades: si A es amigo de B, B es amigo de A. Las líneas no tienen punta.' }];
  for (const x of ['A', 'D']) { const r = alcanza(g, x); l.push({ html: operacion(`desde ${x}`) + red(g, { e: (v) => (v === x ? 'actual' : r.includes(v) ? 'encontrado' : 'fuera') }), frase: r.length === 5 ? `Desde ${x} se llega a todos.` : `Desde ${x} solo se llega a ${lista(r.filter((v) => v !== x))}. Las flechas no dejan volver.` }); }
  if (g.dirigido) l.push({ html: red(g, { marca: (v) => `${g.a.filter((a) => a[0] === v).length}/${g.a.filter((a) => a[1] === v).length}` }), frase: 'Hay dos grados: cuántas flechas salen y cuántas entran. De B salen dos y entra una.' }); else l.push({ html: red(g, { marca: (v) => vecinos(g)[v].length }), frase: 'Un solo grado por nodo. Los grados suman 10: el doble de las 5 aristas.' }); return l;
}
export const KM: Red = { n: { A: [50, 110], B: [190, 40], C: [150, 180], D: [280, 180], E: [380, 90] }, a: [['A', 'B', 9], ['B', 'E', 8], ['A', 'C', 3], ['C', 'D', 2], ['D', 'E', 4], ['B', 'C', 4]] };
export const kms = (xs: string[]) => xs.slice(1).reduce((s, x, i) => s + Number(KM.a[une(KM, xs[i], x)][2]), 0);
function pesos(): Lamina[] {
  const g = KM, c1 = ['A', 'B', 'E'], c2 = ['A', 'C', 'D', 'E'], f = (frase: string, o = {}): Lamina => ({ html: operacion('de A a E') + red(g, o), frase });
  return [f('El número de cada arista es su peso. Aquí, kilómetros.'), f(`Con menos paradas: A, B, E. Son 2 aristas y 9 + 8 = ${kms(c1)} kilómetros.`, { e: de(c1, 'aviso'), a: camino(g, c1)(AMARILLO) }), f(`Con menos kilómetros: A, C, D, E. Son 3 aristas y 3 + 2 + 4 = ${kms(c2)} kilómetros.`, { e: de(c2, 'encontrado'), a: camino(g, c2)(LIMA) }), f('El camino más corto depende de qué se cuente: las aristas o sus pesos.', { e: (v: string) => (c2.includes(v) ? 'encontrado' : 'aviso'), a: (i: number) => camino(g, c1)(AMARILLO)(i) || camino(g, c2)(LIMA)(i) })];
}
const CINCO: Red = { n: { 0: [70, 40], 1: [190, 34], 2: [130, 120], 3: [270, 110], 4: [360, 40] }, a: [['0', '1'], ['0', '2'], ['1', '2'], ['1', '3'], ['3', '4']] };
export function matriz(): { laminas: Lamina[]; m: number[][] } {
  const m = Array.from({ length: 5 }, () => Array(5).fill(0)), ids = [0, 1, 2, 3, 4], l: Lamina[] = [], f = (k: number, frase: string, e: (f: number, c: number) => Estado = () => '') => l.push({ html: red(CINCO, { a: (i) => (i === k ? LIMA : i < k ? '' : '#4a3d66'), alto: 145 }) + rejilla(m, e, { cab: ids, lado: ids, w: 36, h: 27 }), frase });
  f(-1, 'Una tabla con una fila y una columna por nodo. Al empezar, todo ceros.'); CINCO.a.forEach(([a, b], k) => { const x = Number(a), y = Number(b); m[x][y] = m[y][x] = 1; f(k, `Arista ${a}-${b}: un 1 en la fila ${a}, columna ${b}. Y otro en la fila ${b}, columna ${a}.`, (r, c) => ((r === x && c === y) || (r === y && c === x) ? 'actual' : m[r][c] ? 'encontrado' : '')); });
  f(9, `¿Hay arista entre 1 y 4? Se mira una casilla: 0. No. De las 25 casillas, solo ${m.flat().reduce((s, x) => s + x, 0)} tienen un 1.`, (r, c) => (r === 1 && c === 4 ? 'otro' : '')); return { laminas: l, m };
}
export function listas(): { laminas: Lamina[]; v: number[][] } {
  const v: number[][] = [[], [], [], [], []], l: Lamina[] = [], f = (k: number, frase: string, e: (r: number, c: number) => Estado = () => '') => l.push({ html: red(CINCO, { a: (i) => (i === k ? LIMA : i < k ? '' : '#4a3d66'), alto: 145 }) + rejilla(v.map((x) => [...x, ...Array(3 - x.length).fill('')]), (r, c) => (c >= v[r].length ? 'fuera' : e(r, c)), { lado: ['0 →', '1 →', '2 →', '3 →', '4 →'], w: 36, h: 27 }), frase });
  f(-1, 'Una lista vacía por cada nodo.'); CINCO.a.forEach(([a, b], k) => { const x = Number(a), y = Number(b); v[x].push(y); v[y].push(x); f(k, `Arista ${a}-${b}: el ${b} entra en la lista del ${a}, y el ${a}, en la del ${b}.`, (r, c) => ((r === x || r === y) && c === v[r].length - 1 ? 'actual' : 'encontrado')); });
  f(9, `Los vecinos del 1 están juntos: ${lista(v[1])}. En total se han guardado ${v.flat().length} números, dos por arista.`, (r) => (r === 1 ? 'celeste' : '')); return { laminas: l, v };
}
function aristas(): Lamina[] {
  const xs = KM.a, o = [...xs].sort((a, b) => Number(a[2]) - Number(b[2])), t = (ys: typeof xs, k = -1) => rejilla([ys.map((a) => a[0]), ys.map((a) => a[1]), ys.map((a) => a[2]!)], (_, c) => (c === k ? 'actual' : ''), { lado: ['de', 'a', 'km'], w: 46, h: 30 });
  return [{ html: red(KM) + t(xs), frase: 'Seis aristas, seis columnas: de dónde, a dónde y cuánto. No hay nada más.' }, { html: red(KM, { a: (i) => (xs[i] === o[0] ? LIMA : '') }) + t(o, 0), frase: 'Ordenarlas por peso es ordenar una lista. La más corta es C-D, con 2.' }, { html: red(KM, { e: de(['B'], 'actual'), a: (i) => (xs[i].slice(0, 2).includes('B') ? AMARILLO : '') }) + rejilla([o.map((a) => a[0]), o.map((a) => a[1]), o.map((a) => a[2]!)], (r, c) => (r < 2 && o[c][r] === 'B' ? 'aviso' : ''), { lado: ['de', 'a', 'km'], w: 46, h: 30 }), frase: 'Pero para saber los vecinos de B hay que mirarlas todas, una por una.' }];
}
export const vecinas = (fs: number, cs: number, f: number, c: number) => [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([a, b]) => [f + a, c + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < fs && b < cs);
function implicito(o: string): Lamina[] {
  const [f, c] = o === 'Una esquina' ? [0, 0] : [1, 2], num = Array.from({ length: 4 }, (_, i) => Array.from({ length: 5 }, (_, j) => i * 5 + j)), v = vecinas(4, 5, f, c), d = [['arriba', -1, 0], ['abajo', 1, 0], ['izquierda', 0, -1], ['derecha', 0, 1]] as const, l: Lamina[] = [{ html: rejilla(num, () => '', { w: 46 }), frase: 'Un tablero de 4 filas y 5 columnas. Cada casilla es un nodo, y nadie ha escrito las aristas.' }, { html: rejilla(num, (a, b) => (a === f && b === c ? 'actual' : ''), { w: 46 }), frase: `La casilla de la fila ${f}, columna ${c}, es el nodo ${f} × 5 + ${c} = ${f * 5 + c}. ¿Quiénes son sus vecinos?` }];
  const ya: number[] = []; for (const [n, a, b] of d) { const x = f + a, y = c + b, dentro = x >= 0 && y >= 0 && x < 4 && y < 5; if (dentro) ya.push(x * 5 + y); l.push({ html: rejilla(num, (p, q) => (p === f && q === c ? 'actual' : p === x && q === y ? 'celeste' : ya.includes(p * 5 + q) ? 'encontrado' : ''), { w: 46 }), frase: `Hacia ${n}: fila ${x}, columna ${y}. ${dentro ? `Es el ${x * 5 + y}.` : 'Se sale del tablero: no cuenta.'}` }); }
  l.push({ html: rejilla(num, (p, q) => (p === f && q === c ? 'actual' : ya.includes(p * 5 + q) ? 'encontrado' : ''), { w: 46 }), frase: `Tiene ${v.length} vecinos. Se han calculado al preguntar, sin guardar nada.` }); return l;
}
function real(o: string): Lamina[] {
  const M: Record<string, [Red, string[]]> = { Metro: [{ n: { Sol: [70, 100], Mar: [190, 100], Luz: [310, 100], Rio: [190, 30], Paz: [190, 180] }, a: [['Sol', 'Mar', 3], ['Mar', 'Luz', 4], ['Rio', 'Mar', 2], ['Mar', 'Paz', 5]] }, ['Un metro: nodos, las estaciones; aristas, los tramos; pesos, los minutos.', 'Mar es la estación con más grado. Si se cierra, la red se rompe en cuatro trozos.']], Páginas: [{ n: { A: [80, 50], B: [210, 40], C: [340, 60], D: [140, 160], E: [290, 170] }, a: [['A', 'B'], ['C', 'B'], ['D', 'B'], ['E', 'B'], ['B', 'C'], ['D', 'E']], dirigido: true }, ['Páginas y enlaces: un enlace va en un solo sentido.', 'A la página B le llegan cuatro enlaces. Un buscador piensa que es importante.']], Tareas: [{ n: { A: [60, 60], B: [60, 160], C: [190, 110], D: [310, 60], E: [310, 160] }, a: [['A', 'C'], ['B', 'C'], ['C', 'D'], ['C', 'E']], dirigido: true }, ['Tareas: la flecha dice «va antes que».', 'C espera a A y a B. Hasta que C no acaba, D y E no pueden empezar.']] };
  const [g, [f1, f2]] = M[o], centro = { Metro: 'Mar', Páginas: 'B', Tareas: 'C' }[o]!, r = o === 'Metro' ? 22 : 18; return [{ html: red(g, { r }), frase: f1 }, { html: red(g, { r, e: (v) => (v === centro ? 'actual' : ''), a: (i) => (g.a[i].slice(0, 2).includes(centro) ? CELESTE : '') }), frase: f2 }];
}
export const grafos: Record<string, Dibujo> = {
  'grafo-partes': { nombre: 'Las partes de un grafo', hace: partes }, 'grafo-sentido': { nombre: 'Con flechas y sin flechas', etiqueta: 'Tipo', opciones: ['No dirigido', 'Dirigido'], hace: sentido },
  'grafo-pesos': { nombre: 'Un grafo con pesos', hace: pesos }, 'grafo-matriz': { nombre: 'Matriz de adyacencia', hace: () => matriz().laminas }, 'grafo-lista': { nombre: 'Lista de adyacencia', hace: () => listas().laminas }, 'grafo-aristas': { nombre: 'Lista de aristas', hace: aristas },
  'grafo-implicito': { nombre: 'Vecinos calculados', etiqueta: 'Casilla', opciones: ['En medio', 'Una esquina'], hace: implicito }, 'grafo-real': { nombre: 'Grafos por todas partes', etiqueta: 'Ejemplo', opciones: ['Metro', 'Páginas', 'Tareas'], hace: real },
};
