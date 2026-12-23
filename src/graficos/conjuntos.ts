// Gráficos de la sección 31: unión-búsqueda. Un bosque escrito como lista de padres; la raíz es su propio padre.
import { hilera, operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

const COLOR: Partial<Record<Estado, string>> = { actual: LIMA, encontrado: '#00e676', otro: '#ff7cc4', aviso: AMARILLO, celeste: CELESTE };
export const raiz = (p: number[], x: number) => { while (p[x] !== x) x = p[x]; return x; };
export const hondo = (p: number[], x: number) => { let c = 0; while (p[x] !== x) { x = p[x]; c++; } return c; };
const camino = (p: number[], x: number) => { const r = [x]; while (p[x] !== x) r.push((x = p[x])); return r; };
function bosque(p: number[], e: (v: number) => Estado = () => '', alto = 256, paso = 52): string {
  const X = new Map<number, number>(); let hueco = 0; const pon = (v: number): number => { const h = p.flatMap((q, i) => (q === v && i !== v ? [i] : [])).map(pon), x = h.length ? (h[0] + h.at(-1)!) / 2 : hueco++; X.set(v, x); return x; }; p.forEach((q, i) => { if (q === i) pon(i); });
  const sep = Math.min(54, 424 / hueco), x = (v: number) => 215 + (X.get(v)! - (hueco - 1) / 2) * sep, y = (v: number) => 24 + hondo(p, v) * paso;
  return svg(`0 0 430 ${alto}`, p.map((q, i) => (q === i ? '' : `<path d="M${x(i)} ${y(i)}L${x(q)} ${y(q)}" stroke="${VIOLETA}" stroke-width="2.5"/>`)).join('') + p.map((q, i) => { const c = COLOR[e(i)]; return `<circle cx="${x(i)}" cy="${y(i)}" r="18" fill="${c ?? '#1f1433'}" stroke="${q === i ? CELESTE : VIOLETA}" stroke-width="${q === i ? 3.5 : 2.5}"/><text x="${x(i)}" y="${y(i)}" font-size="15" fill="${c ? '#0b0712' : '#fff'}">${i}</text>`; }).join(''), 'mapa');
}
const nueva = (n: number) => Array.from({ length: n }, (_, i) => i);
const veces = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export function etiquetas(): { laminas: Lamina[]; g: number[] } {
  const g = nueva(6), l: Lamina[] = [{ html: hilera(g, () => ''), frase: 'Seis personas, cada una en su grupo. Dentro de la casilla, el número de su grupo.' }];
  for (const [a, b] of [[0, 1], [2, 3], [1, 3], [0, 2]]) { const ga = g[a], gb = g[b], op = operacion(`unir ${a} y ${b}`); if (ga === gb) { l.push({ html: op + hilera(g, (i) => (i === a || i === b ? 'aviso' : '')), frase: `Las dos están ya en el grupo ${ga}. No hay nada que hacer.` }); continue; } const m = g.flatMap((x, i) => (x === gb ? [i] : [])); for (const i of m) g[i] = ga; l.push({ html: op + hilera(g, (i) => (m.includes(i) ? 'actual' : g[i] === ga ? 'encontrado' : '')), frase: `El grupo ${gb} pasa a ser el ${ga}. Se ha mirado toda la lista y ha cambiado ${veces(m.length, 'casilla', 'casillas')}.` }); }
  const k = new Set(g).size; l.push({ html: hilera(g), frase: `Quedan ${k} grupos. Saber si dos están juntos es comparar dos casillas.` }); return { laminas: l, g };
}
const PARES: Record<string, number[][]> = { 'Tres uniones': [[0, 1], [2, 3], [1, 3]], 'Ya estaban juntos': [[0, 1], [1, 2], [0, 2]] };
export function unir(o: string): { laminas: Lamina[]; p: number[] } {
  const p = nueva(5), l: Lamina[] = [{ html: bosque(p, undefined, 160), frase: 'Cada elemento empieza solo: es la raíz de su propio árbol.' }];
  for (const [a, b] of PARES[o]) { const op = operacion(`unir ${a} y ${b}`), ra = raiz(p, a), rb = raiz(p, b), v = [...camino(p, a), ...camino(p, b)]; l.push({ html: op + bosque(p, (i) => (i === ra || i === rb ? 'actual' : v.includes(i) ? 'aviso' : ''), 160), frase: ra === rb ? `Se sube desde los dos: la raíz es la misma, el ${ra}. Ya estaban juntos, y no se hace nada.` : `Se sube desde cada uno hasta su raíz: ${ra} y ${rb}.` }); if (ra !== rb) { p[ra] = rb; l.push({ html: op + bosque(p, (i) => (i === ra ? 'encontrado' : i === rb ? 'actual' : ''), 160), frase: `El ${ra} pasa a colgar del ${rb}. Con un solo cambio se unen los dos grupos.` }); } }
  return { laminas: l, p };
}
export function comoUnir(o: string): { laminas: Lamina[]; p: number[] } {
  const rango = o === 'Por rango', p = nueva(5), r = Array(5).fill(0), l: Lamina[] = [{ html: bosque(p, undefined, 256), frase: 'Se van a unir el 0 y el 1, el 0 y el 2, el 0 y el 3, el 0 y el 4.' }];
  for (let b = 1; b < 5; b++) { let x = raiz(p, 0), y = raiz(p, b); const pasos = hondo(p, 0); if (rango && r[x] < r[y]) [x, y] = [y, x]; if (rango) { p[y] = x; if (r[x] === r[y]) r[x]++; } else p[x] = y; l.push({ html: operacion(`unir 0 y ${b}`) + bosque(p, (i) => (i === (rango ? y : x) ? 'encontrado' : i === (rango ? x : y) ? 'actual' : '')), frase: rango ? (b === 1 ? 'Las dos raíces tienen rango 0. Se elige una, y su rango sube a 1.' : `El ${b} tiene menos rango: cuelga del ${x}. El árbol no crece.`) : `Desde el 0 se han subido ${veces(pasos, 'rama', 'ramas')}. La raíz ${x} cuelga del ${y}: un nivel más.` }); }
  const m = Math.max(...p.map((_, i) => hondo(p, i))); l.push({ html: bosque(p, (i) => (hondo(p, i) === m ? 'aviso' : ''), 256), frase: rango ? 'Las mismas uniones, y nadie está a más de una rama de la raíz.' : `Una fila. Desde el fondo hay ${m} ramas hasta la raíz: es una lista enlazada.` }); return { laminas: l, p };
}
export const LARGA = [0, 0, 1, 2, 3, 2, 4];
export function comprime(o: string): { laminas: Lamina[]; p: number[] } {
  const p = [...LARGA], x = 6, c = camino(p, x), op = operacion(`buscar ${x}`), l: Lamina[] = [{ html: op + bosque(p, (i) => (i === x ? 'actual' : ''), 300, 48), frase: `Se busca la raíz del ${x}. Está a ${hondo(p, x)} ramas.` }];
  if (o === 'Dos pasadas') { l.push({ html: op + bosque(p, (i) => (i === 0 ? 'encontrado' : c.includes(i) ? 'aviso' : ''), 300, 48), frase: `Primera pasada: subir hasta la raíz, el 0. Por el camino están ${c.slice(0, -1).join(', ')}.` }); for (const i of c) if (i && p[i]) { p[i] = 0; l.push({ html: op + bosque(p, (v) => (v === i ? 'actual' : v === 0 ? 'encontrado' : ''), 300, 48), frase: `Segunda pasada: el ${i} se cuelga directamente del 0, con todo lo que tenía debajo.` }); } }
  else { let v = x; while (p[v] !== v) { const antes = p[v], ab = p[antes]; p[v] = ab; l.push({ html: op + bosque(p, (i) => (i === v ? 'actual' : i === ab ? 'encontrado' : ''), 300, 48), frase: antes === ab ? `El ${v} ya colgaba de la raíz.` : `El ${v} deja a su padre, el ${antes}, y cuelga de su abuelo, el ${ab}. Se salta al ${ab}.` }); v = ab; } }
  l.push({ html: bosque(p, (i) => (c.includes(i) && i ? 'celeste' : ''), 300, 48), frase: `La próxima vez, el ${x} está a ${veces(hondo(p, x), 'rama', 'ramas')}. Y los que había en el camino también han subido.` }); return { laminas: l, p };
}
export function cables(): { laminas: Lamina[]; sobran: string[]; grupos: number } {
  const p = nueva(6), r = Array(6).fill(0), l: Lamina[] = [{ html: bosque(p, undefined, 160), frase: 'Seis computadoras sin conectar. Van llegando cables.' }], sobran: string[] = []; let g = 6;
  for (const [a, b] of [[0, 1], [2, 3], [1, 2], [0, 3], [4, 5], [3, 4]]) { let x = raiz(p, a), y = raiz(p, b); const op = operacion(`cable ${a}-${b}`); if (x === y) { sobran.push(`${a}-${b}`); l.push({ html: op + bosque(p, (i) => (i === a || i === b ? 'otro' : ''), 160), frase: `El ${a} y el ${b} ya estaban conectados: este cable cierra un círculo. Sobra.` }); continue; } if (r[x] < r[y]) [x, y] = [y, x]; p[y] = x; if (r[x] === r[y]) r[x]++; g--; l.push({ html: op + bosque(p, (i) => (i === a || i === b ? 'actual' : ''), 160), frase: g === 1 ? 'Une los dos últimos grupos: ya hay camino entre todas.' : `Une dos grupos. Quedan ${g}.` }); }
  return { laminas: l, sobran, grupos: g };
}
export const conjuntos: Record<string, Dibujo> = {
  'union-etiquetas': { nombre: 'Grupos con etiquetas', hace: () => etiquetas().laminas },
  'union-unir': { nombre: 'Unir y buscar', etiqueta: 'Caso', opciones: ['Tres uniones', 'Ya estaban juntos'], hace: (o) => unir(o).laminas },
  'union-rango': { nombre: 'Quién cuelga de quién', etiqueta: 'Manera', opciones: ['Sin mirar', 'Por rango'], hace: (o) => comoUnir(o).laminas },
  'union-comprime': { nombre: 'Compresión de caminos', etiqueta: 'Manera', opciones: ['Dos pasadas', 'Por mitades'], hace: (o) => comprime(o).laminas },
  'union-cables': { nombre: 'El cable que sobra', hace: () => cables().laminas },
};
