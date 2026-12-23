// Gráficos de la sección 41: problemas clásicos de grafos.
import { fila, operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import { CABLES } from './expansion.ts';
import type { Dibujo } from './lineales.ts';
import { COLOR, GRIS, lista, red, vecinos, type Red } from './red.ts';

const ROSA = '#ff7cc4', GR: Estado[] = ['encontrado', 'celeste', 'aviso', 'otro'];
const REJA: Red = { n: { 0: [60, 40], 1: [215, 40], 2: [370, 40], 3: [60, 160], 4: [215, 160], 5: [370, 160] }, a: [['0', '1'], ['0', '3'], ['1', '2'], ['1', '4'], ['2', '5'], ['3', '4'], ['4', '5']] };
export function dosLados(malo: boolean): { bien: boolean; laminas: Lamina[] } {
  const g: Red = malo ? { ...REJA, a: [...REJA.a, ['2', '4']] } : REJA, v = vecinos(g), l: Record<string, number> = { 0: 0 }, c = ['0'], ls: Lamina[] = [], e = (x: string): Estado => (x in l ? (l[x] ? 'otro' : 'celeste') : '');
  ls.push({ html: red(g, { e }), frase: 'El 0 va al equipo azul. Todos sus vecinos tendrán que ser rosas.' });
  for (const x of c) for (const y of v[x]) { if (!(y in l)) { l[y] = 1 - l[x]; c.push(y); ls.push({ html: red(g, { e, a: (i) => (g.a[i].includes(x) && g.a[i].includes(y) ? AMARILLO : '') }), frase: `El ${y} es vecino del ${x}: ${l[y] ? 'rosa' : 'azul'}.` }); } else if (l[y] === l[x]) { ls.push({ html: red(g, { e, a: (i) => (g.a[i].includes(x) && g.a[i].includes(y) ? AMARILLO : GRIS) }), frase: `El ${x} y el ${y} son vecinos y tienen el mismo color. No hay manera: no es bipartito.` }); return { bien: false, laminas: ls }; } }
  ls.push({ html: red({ ...g, n: { 0: [110, 30], 2: [110, 100], 4: [110, 170], 1: [320, 30], 3: [320, 100], 5: [320, 170] } }, { e }), frase: 'Sin choques. Con los mismos nodos en dos columnas se ve mejor: todas las aristas cruzan.' }); return { bien: true, laminas: ls };
}
const MAPA: Record<string, [number, number, number, number]> = { A: [5, 5, 130, 90], B: [135, 5, 160, 90], C: [295, 5, 130, 90], D: [5, 95, 205, 90], E: [210, 95, 215, 90] };
export const PAISES: Red = { n: { A: [70, 50], B: [215, 50], C: [360, 50], D: [107, 140], E: [317, 140] }, a: [['A', 'B'], ['A', 'D'], ['B', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'E'], ['D', 'E']] };
export function colorea(orden: string): { color: Record<string, number>; laminas: Lamina[] } {
  const v = vecinos(PAISES), c: Record<string, number> = {}, mapa = () => svg('0 0 430 190', Object.entries(MAPA).map(([p, [x, y, w, h]]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c[p] ? COLOR[GR[c[p] - 1]] : '#1f1433'}" stroke="#0b0712" stroke-width="4"/><text x="${x + w / 2}" y="${y + h / 2}" font-size="18" fill="${c[p] ? '#0b0712' : '#fff'}">${p}${c[p] ? c[p] : ''}</text>`).join(''), 'mapa');
  const l: Lamina[] = [{ html: mapa(), frase: 'Cinco países. Dos que se tocan no pueden llevar el mismo color.' }, { html: red(PAISES), frase: 'El mismo mapa como grafo: un nodo por país, y una arista si se tocan.' }];
  for (const p of orden) { const usan = [...new Set(v[p].filter((x) => c[x]).map((x) => c[x]))].sort(); let k = 1; while (usan.includes(k)) k++; c[p] = k; l.push({ html: mapa(), frase: `${p}: ${usan.length ? `sus vecinos ya usan ${lista(usan)}` : 'ningún vecino tiene color'}. Le toca el ${k}.` }); }
  l.push({ html: red(PAISES, { e: (x) => GR[c[x] - 1] }), frase: `En el orden ${[...orden].join(', ')} se usan ${Math.max(...Object.values(c))} colores.` }); return { color: c, laminas: l };
}
export const CASITA: Red = { n: { 0: [125, 215], 1: [305, 215], 2: [305, 105], 3: [125, 105], 4: [215, 35] }, a: [['0', '1'], ['1', '2'], ['2', '3'], ['0', '3'], ['0', '2'], ['1', '3'], ['2', '4'], ['3', '4']] };
export function euler(g: Red, de: string): string[] { const q = g.a.map(() => true), pila = [de], r: string[] = []; while (pila.length) { const x = pila.at(-1)!, o = g.a.map((a, i) => [a[0] === x ? a[1] : a[1] === x ? a[0] : '', i] as const).filter(([y, i]) => y !== '' && q[i]).sort((a, b) => a[0].localeCompare(b[0]))[0]; if (o) { q[o[1]] = false; pila.push(o[0]); } else r.push(pila.pop()!); } return r; }
function puentesDe(k: number): Lamina[] {
  const P: Record<string, [number, number]> = { N: [190, 30], I: [120, 115], S: [190, 200], E: [345, 115] }, T = ['M190 30Q95 40 120 115', 'M190 30Q185 90 120 115', 'M190 200Q95 190 120 115', 'M190 200Q185 140 120 115', 'M190 30L345 115', 'M190 200L345 115', 'M120 115L345 115'], G: Record<string, number> = { N: 3, S: 3, I: 5, E: 3 };
  const pinta = (m: boolean) => svg('0 0 430 230', T.map((d) => `<path d="${d}" stroke="${VIOLETA}" stroke-width="3" fill="none"/>`).join('') + Object.entries(P).map(([x, [a, b]]) => `<circle cx="${a}" cy="${b}" r="19" fill="${m ? ROSA : '#1f1433'}" stroke="${VIOLETA}" stroke-width="2.5"/><text x="${a}" y="${b}" font-size="16" fill="${m ? '#0b0712' : '#fff'}">${m ? G[x] : x}</text>`).join(''), 'mapa');
  return k ? [] : [{ html: pinta(false), frase: 'Königsberg: dos orillas, N y S, la isla I y el barrio E. Siete puentes.' }, { html: pinta(true), frase: 'Cuántos puentes salen de cada sitio: 3, 3, 5 y 3. Los cuatro son impares: no se puede.' }];
}
function casita(): Lamina[] {
  const g = CASITA, v = vecinos(g), c = euler(g, '0'), l: Lamina[] = [{ html: red(g, { marca: (x) => v[x].length, e: (x) => (v[x].length % 2 ? 'otro' : '') }), frase: 'Cuántas líneas salen de cada punto. Solo dos son impares: el 0 y el 1. Se puede, empezando por uno y acabando en el otro.' }], usadas: number[] = [];
  for (let k = 1; k < c.length; k++) { const i = g.a.findIndex((a) => a.includes(c[k]) && a.includes(c[k - 1])); usadas.push(i); l.push({ html: red(g, { e: (x) => (x === c[k] ? 'actual' : ''), a: (j) => (j === i ? AMARILLO : usadas.includes(j) ? LIMA : '') }) + fila('recorrido', c.slice(0, k + 1)), frase: k === c.length - 1 ? 'Las ocho líneas, sin levantar el lápiz ni repetir ninguna.' : `Línea ${k}: del ${c[k - 1]} al ${c[k]}.` }); } return l;
}
export function hamilton(): { ruta: string[]; laminas: Lamina[] } {
  const g = CABLES, v = vecinos(g), l: Lamina[] = [], sin: Red = { n: g.n, a: g.a.map(([a, b]) => [a, b]) }; let fin: string[] = [];
  const foto = (r: string[], frase: string, cierra = false) => { const w = cierra ? [...r, r[0]] : r; l.push({ html: red(sin, { e: (x) => (x === r.at(-1) ? 'actual' : r.includes(x) ? 'encontrado' : ''), a: (i) => (w.some((x, k) => k > 0 && sin.a[i].includes(x) && sin.a[i].includes(w[k - 1])) ? LIMA : '') }) + fila('ruta', r), frase }); };
  const sigue = (r: string[]): boolean => { const x = r.at(-1)!; if (r.length === 6) { if (v[x].includes('0')) { fin = r; foto(r, `Están los seis, y del ${x} se vuelve al 0. Encontrado.`, true); return true; } foto(r, `Están los seis, pero del ${x} no se puede volver al 0. Atrás.`); return false; } const s = v[x].filter((y) => !r.includes(y)); foto(r, s.length ? `Del ${x} se puede ir a ${lista(s)}. Se prueba el ${s[0]}.` : `Del ${x} no se puede seguir, y faltan nodos. Atrás.`); return s.some((y) => sigue([...r, y])); };
  sigue(['0']); return { ruta: fin, laminas: l };
}
const SITIOS: [number, number][] = [[125, 185], [275, 90], [55, 65], [370, 130], [200, 70], [230, 185]];
export const KM = SITIOS.map((p) => SITIOS.map((q) => Math.round(Math.hypot(p[0] - q[0], p[1] - q[1]) / 10)));
export const mide = (r: number[]) => r.reduce((s, x, i) => s + KM[x][r[(i + 1) % r.length]], 0);
export function viaje(o: string): { ruta: number[]; laminas: Lamina[] } {
  const g: Red = { n: Object.fromEntries(SITIOS.map((p, i) => [i, p])), a: SITIOS.flatMap((_, i) => SITIOS.flatMap((_, j): [string, string][] => (i < j ? [[String(i), String(j)]] : []))) };
  const pinta = (r: number[], cierra: boolean, num = true) => { const w = cierra ? [...r, r[0]] : r, s = w.slice(1).map((x, i): [string, string, number] => [String(w[i]), String(x), KM[w[i]][x]]); return red({ n: g.n, a: s }, { e: (x) => (x === '0' ? 'actual' : r.includes(Number(x)) ? 'encontrado' : ''), a: () => LIMA, alto: 215, peso: num ? undefined : () => '' }); };
  const l: Lamina[] = [{ html: red({ n: g.n, a: [] }, { e: (x) => (x === '0' ? 'actual' : ''), alto: 215 }), frase: 'Hay que salir del 0, pasar por los otros cinco y volver.' }];
  if (o === 'El más cercano') { const r = [0]; while (r.length < 6) { const x = r.at(-1)!, y = [1, 2, 3, 4, 5].filter((z) => !r.includes(z)).sort((a, b) => KM[x][a] - KM[x][b])[0]; r.push(y); l.push({ html: pinta(r, false), frase: `Del ${x}, el más cercano sin visitar es el ${y}, a ${KM[x][y]}.` }); } l.push({ html: operacion(`total ${mide(r)}`) + pinta(r, true), frase: `Y ahora hay que volver, desde muy lejos: ${KM[r[5]][0]}. En total, ${mide(r)}.` }); return { ruta: r, laminas: l }; }
  if (o === 'La mejor') { let r: number[] = []; const f = (p: number[]): void => { if (p.length === 6) { if (!r.length || mide(p) < mide(r)) r = p; return; } for (let x = 1; x < 6; x++) if (!p.includes(x)) f([...p, x]); }; f([0]); l.push({ html: operacion(`total ${mide(r)}`) + pinta(r, true), frase: `La mejor de todas: ${mide(r)}. Empieza por el 2, que no era el más cercano.` }); return { ruta: r, laminas: l }; }
  const a: [number, number][] = [], en = [0]; while (en.length < 6) { let m: [number, number] = [0, 0], w = Infinity; for (const x of en) for (let y = 0; y < 6; y++) if (!en.includes(y) && KM[x][y] < w) { w = KM[x][y]; m = [x, y]; } a.push(m); en.push(m[1]); }
  const t = a.reduce((s, [x, y]) => s + KM[x][y], 0), r: number[] = [], f = (x: number): void => { r.push(x); a.flatMap(([p, q]) => (p === x ? [q] : [])).sort((p, q) => p - q).forEach(f); }; f(0);
  l.push({ html: operacion(`red mínima ${t}`) + red({ n: g.n, a: a.map(([x, y]) => [String(x), String(y), KM[x][y]]) }, { alto: 215, a: () => CELESTE }), frase: `La red mínima que los une mide ${t}. Ninguna ruta puede medir menos.` }, { html: operacion(`total ${mide(r)}`) + pinta(r, true, false), frase: `Se recorre la red en profundidad, saltando lo repetido: ${r.join('-')}. Del 3 al 4 se pasa junto al 1 sin parar. Total: ${mide(r)}, menos del doble de ${t}.` }); return { ruta: r, laminas: l };
}
export const WEBS: Red = { n: { 0: [80, 45], 1: [350, 45], 2: [215, 110], 3: [365, 180] }, a: [['0', '1'], ['0', '2'], ['1', '2'], ['2', '0'], ['3', '2']], dirigido: true };
export function rango(vueltas: number): number[] { const v = vecinos(WEBS); let p = [0.25, 0.25, 0.25, 0.25]; for (let k = 0; k < vueltas; k++) { const q = p.map(() => 0.15 / 4); p.forEach((x, i) => v[i].forEach((j) => { q[Number(j)] += (0.85 * x) / v[i].length; })); p = q; } return p; }
export const pc = (vueltas: number) => rango(vueltas).map((x) => Math.round(x * 100));
function paginas(): Lamina[] { return [0, 1, 2, 3, 50].map((k) => { const p = pc(k), m = Math.max(...p); return { html: red(WEBS, { marca: (x) => `${p[Number(x)]} %`, e: (x) => (p[Number(x)] === m && k ? 'actual' : 'celeste'), alto: 210 }), frase: k === 0 ? 'Cuatro páginas y sus enlaces. Al empezar, las visitas se reparten por igual.' : k === 50 ? 'Tras 50 vueltas ya no cambia. Gana la 2, y la 0 va segunda: tiene un solo enlace, pero de la mejor.' : `Vuelta ${k}: cada página reparte lo suyo entre las que enlaza.` }; }); }
export const clasicos: Record<string, Dibujo> = {
  'cla-lados': { nombre: 'Dos equipos', etiqueta: 'Grafo', opciones: ['Se puede', 'No se puede'], hace: (o) => dosLados(o !== 'Se puede').laminas }, 'cla-mapa': { nombre: 'Colorear un mapa', etiqueta: 'Orden', opciones: ['A, C, D, B, E', 'B, D, E, A, C'], hace: (o) => colorea(o.replaceAll(', ', '')).laminas },
  'cla-euler': { nombre: 'Pasar por todas las líneas', etiqueta: 'Dibujo', opciones: ['La casita', 'Los siete puentes'], hace: (o) => (o === 'La casita' ? casita() : puentesDe(0)) }, 'cla-hamilton': { nombre: 'Pasar por todos los nodos', hace: () => hamilton().laminas },
  'cla-viaje': { nombre: 'La vuelta más corta', etiqueta: 'Manera', opciones: ['El más cercano', 'La mejor', 'Con la red mínima'], hace: (o) => viaje(o).laminas }, 'cla-paginas': { nombre: 'PageRank', hace: paginas },
};
