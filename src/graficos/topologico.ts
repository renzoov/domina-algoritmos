// Gráficos de la sección 36: orden topológico.
import { fila, type Estado } from './arboles.ts';
import { CELESTE, LIMA, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { GRIS, lista, red, une, vecinos, type Red } from './red.ts';

export const TAREAS: Red = { n: { 0: [55, 50], 1: [55, 160], 2: [170, 50], 3: [170, 160], 4: [285, 105], 5: [385, 105] }, a: [['0', '2'], ['1', '2'], ['1', '3'], ['2', '4'], ['3', '4'], ['4', '5']], dirigido: true };
const CIRC: Red = { ...TAREAS, a: [['0', '2'], ['1', '2'], ['1', '3'], ['2', '4'], ['4', '3'], ['3', '2'], ['4', '5']] };
export const ROPA: Red = { n: { Calcetín: [70, 40], Pantalón: [70, 150], Camisa: [215, 40], Zapato: [215, 150], Cinturón: [360, 150], Abrigo: [360, 40] }, a: [['Calcetín', 'Zapato'], ['Pantalón', 'Zapato'], ['Pantalón', 'Cinturón'], ['Camisa', 'Abrigo'], ['Camisa', 'Cinturón']], dirigido: true };
/** ¿El orden respeta todas las flechas? */
export const respeta = (g: Red, o: string[]) => o.length === Object.keys(g.n).length && g.a.every(([a, b]) => o.indexOf(a) < o.indexOf(b));
const enLinea = (g: Red, o: string[]): Red => ({ ...g, n: Object.fromEntries(o.map((x, i) => [x, [35 + i * 72, 100]])) });
/** Los nodos en fila con arcos: así se ve si alguna flecha va hacia atrás */
function arcos(g: Red, o: string[], rot = (x: string) => x): string {
  const p = enLinea(g, o).n, r = 24;
  const a = g.a.map(([x, y]) => { const x1 = p[x][0], x2 = p[y][0], mal = x2 < x1, d = Math.abs(x2 - x1), h = 26 + d * 0.16, c = mal ? '#ff7cc4' : CELESTE, s = mal ? 1 : -1, y0 = 100 + s * r; return `<path d="M${x1} ${y0}Q${(x1 + x2) / 2} ${y0 + s * h * 1.6} ${x2} ${y0 + s * 9}" fill="none" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y0 + s * 1}l-5 ${s * 10}h10Z" fill="${c}"/>`; }).join('');
  return `<svg viewBox="0 0 430 200" class="mapa">${a}${o.map((x) => `<circle cx="${p[x][0]}" cy="100" r="${r}" fill="#1f1433" stroke="#a550ff" stroke-width="2.5"/><text x="${p[x][0]}" y="100" font-size="${rot(x).length > 2 ? 11 : 15}" fill="#fff">${rot(x)}</text>`).join('')}</svg>`;
}
function ropa(o: string): Lamina[] {
  const bien = ['Camisa', 'Calcetín', 'Pantalón', 'Zapato', 'Cinturón', 'Abrigo'], otro = ['Pantalón', 'Camisa', 'Cinturón', 'Abrigo', 'Calcetín', 'Zapato'], mal = ['Zapato', 'Camisa', 'Calcetín', 'Pantalón', 'Cinturón', 'Abrigo'], xs = { Uno: bien, Otro: otro, 'Uno malo': mal }[o]!, corto = (x: string) => x.slice(0, 5) + '.';
  const chico: Red = { ...ROPA, n: Object.fromEntries(Object.entries(ROPA.n).map(([k, v]) => [corto(k), v])), a: ROPA.a.map(([a, b]) => [corto(a), corto(b)]) };
  return [{ html: red(chico, { r: 27 }), frase: 'La flecha dice «va antes que». El calcetín, antes que el zapato.' }, { html: arcos(ROPA, xs, corto), frase: respeta(ROPA, xs) ? 'Puestos en fila, todas las flechas van hacia la derecha: es un orden topológico.' : 'Hay dos flechas hacia atrás: el zapato va antes que el calcetín y que el pantalón. No vale.' }];
}
export function kahn(g: Red): { orden: string[]; laminas: Lamina[] } {
  const v = vecinos(g), ent: Record<string, number> = Object.fromEntries(Object.keys(g.n).map((x) => [x, g.a.filter((a) => a[1] === x).length])), cola = Object.keys(g.n).filter((x) => !ent[x]), orden: string[] = [], l: Lamina[] = [];
  const foto = (x: string, frase: string) => l.push({ html: red(g, { e: (y) => (y === x ? 'actual' : orden.includes(y) ? 'fuera' : cola.includes(y) ? 'celeste' : ''), marca: (y) => (orden.includes(y) ? '' : ent[y]), a: (i) => (g.a[i][0] === x ? LIMA : orden.includes(g.a[i][0]) ? GRIS : '') }) + fila('cola', cola) + fila('orden', orden), frase });
  foto('', `El número es cuántas flechas le llegan. ${lista(cola)} no ${cola.length > 1 ? 'esperan' : 'espera'} a nadie: a la cola.`);
  while (cola.length) { const x = cola.shift()!; orden.push(x); const n: string[] = []; for (const y of v[x]) if (--ent[y] === 0) { cola.push(y); n.push(y); } foto(x, `Se hace el ${x} y se quitan sus flechas. ${n.length ? `${lista(n)} se ${n.length > 1 ? 'quedan' : 'queda'} en 0: a la cola.` : v[x].length ? 'Nadie se queda en 0 todavía.' : 'No tenía ninguna.'}`); }
  const t = Object.keys(g.n).length; foto('', orden.length === t ? `Los ${t} están en el orden.` : `La cola está vacía y solo hay ${orden.length} de ${t}. Los que faltan se esperan en círculo, o esperan a ese círculo.`); return { orden, laminas: l };
}
export function porDfs(g: Red): { orden: string[]; laminas: Lamina[] } {
  const v = vecinos(g), vistos: string[] = [], en: string[] = [], orden: string[] = [], l: Lamina[] = [];
  const foto = (x: string, frase: string) => l.push({ html: red(g, { e: (y): Estado => (y === x ? 'actual' : en.includes(y) ? 'celeste' : orden.includes(y) ? 'encontrado' : '') }) + fila('orden (se añade por la izquierda)', orden), frase });
  const baja = (x: string): void => { vistos.push(x); en.push(x); foto(x, `Se entra en el ${x}.`); for (const y of v[x]) if (!vistos.includes(y)) baja(y); en.pop(); orden.unshift(x); foto(x, `Se sale del ${x}: todo lo que va después ya está puesto. Se añade delante.`); };
  for (const x of Object.keys(g.n)) if (!vistos.includes(x)) baja(x); l.push({ html: arcos(g, orden) + fila('orden', orden), frase: 'En fila, ninguna flecha va hacia atrás.' }); return { orden, laminas: l };
}
export const DURA: Record<string, number> = { 0: 3, 1: 2, 2: 4, 3: 1, 4: 2, 5: 5 };
export function largo(): { fin: Record<string, number>; critico: string[]; laminas: Lamina[] } {
  const g = TAREAS, orden = kahn(g).orden, ini: Record<string, number> = {}, fin: Record<string, number> = {}, por: Record<string, string> = {}, l: Lamina[] = [], rot = (y: string) => (fin[y] === undefined ? `${DURA[y]}d` : `${ini[y]}→${fin[y]}`);
  l.push({ html: red(g, { marca: (y) => `${DURA[y]}d` }), frase: 'Encima, los días que dura cada tarea. Las que no se esperan se hacen a la vez.' });
  for (const x of orden) { const antes = g.a.filter((a) => a[1] === x).map((a) => a[0]); ini[x] = Math.max(0, ...antes.map((y) => fin[y])); const q = antes.find((y) => fin[y] === ini[x]); if (q) por[x] = q; fin[x] = ini[x] + DURA[x]; l.push({ html: red(g, { marca: rot, e: (y) => (y === x ? 'actual' : fin[y] !== undefined ? 'encontrado' : ''), a: (i) => (g.a[i][1] === x ? CELESTE : '') }), frase: antes.length ? `El ${x} espera a ${lista(antes)}. Puede empezar el día ${ini[x]} y termina el ${fin[x]}.` : `El ${x} no espera a nadie: del día 0 al ${fin[x]}.` }); }
  const u = Object.keys(fin).reduce((a, b) => (fin[b] > fin[a] ? b : a)), c = [u]; while (por[c[0]]) c.unshift(por[c[0]]); l.push({ html: red(g, { marca: rot, e: (y) => (c.includes(y) ? 'aviso' : ''), a: (i) => (c.slice(1).some((y, j) => une(g, c[j], y) === i) ? LIMA : '') }), frase: `El camino más largo: ${c.join(', ')}. Son ${fin[u]} días. Si se retrasa una de estas, se retrasa todo.` }); return { fin, critico: c, laminas: l };
}
export function oleadas(g: Red): string[][] { const r: string[][] = [], h = new Set<string>(); for (;;) { const o = Object.keys(g.n).filter((x) => !h.has(x) && g.a.every(([a, b]) => b !== x || h.has(a))); if (!o.length) return r; o.forEach((x) => h.add(x)); r.push(o); } }
function aplica(): Lamina[] {
  const g: Red = { n: { app: [365, 105], web: [255, 45], datos: [255, 165], red: [145, 105], texto: [145, 30], base: [40, 105] }, a: [['base', 'red'], ['base', 'texto'], ['texto', 'web'], ['red', 'web'], ['red', 'datos'], ['web', 'app'], ['datos', 'app']], dirigido: true }, os = oleadas(g), l: Lamina[] = [{ html: red(g, { r: 25 }), frase: 'Una aplicación y los paquetes que necesita. La flecha: «se instala antes que».' }], h: string[] = [];
  os.forEach((o, i) => { l.push({ html: red(g, { r: 25, e: (x) => (o.includes(x) ? 'actual' : h.includes(x) ? 'encontrado' : '') }), frase: `Tanda ${i + 1}: ${lista(o)}. ${o.length > 1 ? 'Ninguno necesita al otro: se instalan a la vez.' : ''}` }); h.push(...o); }); return l;
}
export const CIRCULAR = CIRC;
export const topologico: Record<string, Dibujo> = {
  'topo-ropa': { nombre: 'Vestirse', etiqueta: 'Orden', opciones: ['Uno', 'Otro', 'Uno malo'], hace: ropa }, 'topo-kahn': { nombre: 'Quien no espera a nadie', hace: () => kahn(TAREAS).laminas }, 'topo-dfs': { nombre: 'Al salir, delante', hace: () => porDfs(TAREAS).laminas },
  'topo-circular': { nombre: 'Dependencias en círculo', hace: () => kahn(CIRC).laminas }, 'topo-largo': { nombre: 'El camino crítico', hace: () => largo().laminas }, 'topo-paquetes': { nombre: 'Instalar paquetes', hace: aplica },
};
