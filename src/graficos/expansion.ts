// Gráficos de la sección 38: árboles de expansión mínima.
import { fila, operacion, type Estado } from './arboles.ts';
import { AMARILLO, LIMA, type Lamina } from './base.ts';
import { MAPA6 } from './caminos.ts';
import type { Dibujo } from './lineales.ts';
import { GRIS, lista, red, rejilla, type Arista, type Red } from './red.ts';

export const CABLES: Red = { n: MAPA6.n, a: [['0', '1', 6], ['0', '2', 5], ['1', '2', 2], ['1', '3', 7], ['2', '3', 8], ['2', '4', 9], ['3', '4', 3], ['3', '5', 4], ['4', '5', 1]] };
const GR: Estado[] = ['encontrado', 'celeste', 'aviso', 'otro'];
const suma = (as: Arista[]) => as.reduce((s, a) => s + Number(a[2]), 0), nom = (a: Arista) => `${a[0]}-${a[1]}`;
export function kruskal(g: Red): { elegidas: Arista[]; laminas: Lamina[] } {
  const xs = [...g.a].sort((a, b) => Number(a[2]) - Number(b[2])), gr: Record<string, string> = Object.fromEntries(Object.keys(g.n).map((x) => [x, x])), si: Arista[] = [], no: Arista[] = [], l: Lamina[] = [], n = Object.keys(g.n).length;
  const color = () => { const c = [...new Set(Object.values(gr))].filter((r) => Object.values(gr).filter((x) => x === r).length > 1); return (x: string): Estado => (c.includes(gr[x]) ? GR[c.indexOf(gr[x]) % 4] : ''); };
  const foto = (k: number, frase: string) => l.push({ html: red(g, { e: color(), a: (i) => (si.includes(g.a[i]) ? LIMA : g.a[i] === xs[k] ? AMARILLO : no.includes(g.a[i]) ? GRIS : '') }) + rejilla([xs.map(nom), xs.map((a) => a[2]!)], (_, c) => (c === k ? 'actual' : si.includes(xs[c]) ? 'encontrado' : no.includes(xs[c]) ? 'fuera' : ''), { w: 45, h: 28 }), frase });
  foto(-1, 'Las aristas, ordenadas de barata a cara. Cada nodo empieza solo.');
  for (let k = 0; k < xs.length && si.length < n - 1; k++) { const [a, b, p] = xs[k]; if (gr[a] === gr[b]) { no.push(xs[k]); foto(k, `${nom(xs[k])}, de ${p}: ya estaban unidos. Pondría un ciclo: se descarta.`); continue; } si.push(xs[k]); const v = gr[b]; for (const x in gr) if (gr[x] === v) gr[x] = gr[a]; foto(k, `${nom(xs[k])}, de ${p}: une dos grupos distintos. Se pone.`); }
  foto(-1, `${si.length} cables para ${n} nodos. En total, ${si.map((a) => a[2]).join(' + ')} = ${suma(si)}.`); return { elegidas: si, laminas: l };
}
export function prim(g: Red, de = '0'): { elegidas: Arista[]; laminas: Lamina[] } {
  const en = [de], si: Arista[] = [], l: Lamina[] = [], borde = () => g.a.filter((a) => en.includes(a[0]) !== en.includes(a[1])).sort((a, b) => Number(a[2]) - Number(b[2]));
  const foto = (frase: string) => { const b = borde(); l.push({ html: red(g, { e: (x) => (x === en.at(-1) ? 'actual' : en.includes(x) ? 'encontrado' : ''), a: (i) => (si.includes(g.a[i]) ? LIMA : b.includes(g.a[i]) ? AMARILLO : '') }) + fila('salen de la zona', b.map((a) => `${nom(a)}:${a[2]}`), (i) => (i ? '' : 'actual')), frase }); };
  foto(`La zona empieza con el ${de}. En amarillo, los cables que salen de ella.`); while (borde().length) { const a = borde()[0]; si.push(a); en.push(en.includes(a[0]) ? a[1] : a[0]); foto(`El más barato que salía era ${nom(a)}, de ${a[2]}. El ${en.at(-1)} entra en la zona.${borde().length ? '' : ` Están todos: ${si.map((x) => x[2]).join(' + ')} = ${suma(si)}.`}`); } return { elegidas: si, laminas: l };
}
function problema(o: string): Lamina[] {
  const M: Record<string, number[]> = { Cara: [0, 4, 5, 2, 7], Mejor: [0, 1, 3, 6, 8], 'La mínima': [2, 1, 3, 6, 8] }, s = M[o].map((i) => CABLES.a[i]);
  return [{ html: red(CABLES), frase: 'Seis casas. Cada número es lo que cuesta poner ese cable.' }, { html: operacion(`total ${suma(s)}`) + red(CABLES, { e: () => 'encontrado', a: (i) => (M[o].includes(i) ? LIMA : GRIS) }), frase: `Cinco cables, y desde cualquier casa se llega a todas. Cuesta ${suma(s)}.${o === 'La mínima' ? ' No se puede gastar menos.' : ''}` }];
}
function corte(o: string): Lamina[] {
  const A = { 'Solo el 0': ['0'], 'Izquierda y derecha': ['0', '1', '2'], 'Salteados': ['0', '3', '5'] }[o]!, cruza = CABLES.a.filter((a) => A.includes(a[0]) !== A.includes(a[1])).sort((a, b) => Number(a[2]) - Number(b[2])), e = (x: string): Estado => (A.includes(x) ? 'celeste' : 'otro'), k = kruskal(CABLES).elegidas;
  return [{ html: red(CABLES, { e }), frase: `Se reparten los nodos en dos lados: ${lista(A)} en azul, y los demás en rosa.` }, { html: red(CABLES, { e, a: (i) => (cruza.includes(CABLES.a[i]) ? AMARILLO : GRIS) }), frase: `${cruza.length} cables cruzan de un lado al otro. Hay que poner alguno, o los lados quedarían separados.` }, { html: red(CABLES, { e, a: (i) => (CABLES.a[i] === cruza[0] ? LIMA : cruza.includes(CABLES.a[i]) ? AMARILLO : GRIS) }), frase: `El más barato es ${nom(cruza[0])}, de ${cruza[0][2]}. Es seguro ponerlo.` }, { html: red(CABLES, { e, a: (i) => (k.includes(CABLES.a[i]) ? LIMA : GRIS) }), frase: `Y así es: ${nom(cruza[0])} está en la red mínima.` }];
}
export const PUNTOS: [number, number][] = [[50, 50], [95, 35], [80, 90], [300, 50], [345, 75], [310, 105], [180, 185], [225, 170], [215, 215]];
export function grupos(k: number): { sep: number; laminas: Lamina[] } {
  const n = Object.fromEntries(PUNTOS.map((p, i) => [i, p])), todas: Arista[] = []; PUNTOS.forEach((p, i) => PUNTOS.forEach((q, j) => { if (i < j) todas.push([String(i), String(j), Math.round(Math.hypot(p[0] - q[0], p[1] - q[1]))]); })); todas.sort((a, b) => Number(a[2]) - Number(b[2]));
  const gr = PUNTOS.map((_, i) => i), si: Arista[] = [], l: Lamina[] = []; let q = PUNTOS.length, sep = 0; const pinta = (frase: string) => { const c = [...new Set(gr)].filter((r) => gr.filter((x) => x === r).length > 1); l.push({ html: red({ n, a: si.map((a) => [a[0], a[1]]) }, { r: 13, alto: 235, e: (x) => (c.includes(gr[Number(x)]) ? GR[c.indexOf(gr[Number(x)]) % 4] : '') }), frase }); };
  pinta('Nueve puntos. ¿Cuáles van juntos? Al empezar, cada uno es un grupo.'); for (const a of todas) { const [x, y] = [gr[Number(a[0])], gr[Number(a[1])]]; if (x === y) continue; if (q === k) { sep = Number(a[2]); break; } gr.forEach((v, i) => { if (v === y) gr[i] = x; }); si.push(a); q--; pinta(`Se unen los dos grupos más cercanos, por ${nom(a)}. Quedan ${q}.`); }
  pinta(`Se para al llegar a ${k} grupos. El siguiente cable mediría ${sep}: muy lejos.`); return { sep, laminas: l };
}
export const expansion: Record<string, Dibujo> = {
  'exp-problema': { nombre: 'Unir las casas', etiqueta: 'Red', opciones: ['Cara', 'Mejor', 'La mínima'], hace: problema }, 'exp-kruskal': { nombre: 'Kruskal', hace: () => kruskal(CABLES).laminas }, 'exp-prim': { nombre: 'Prim', etiqueta: 'Inicio', opciones: ['Desde el 0', 'Desde el 5'], hace: (o) => prim(CABLES, o.at(-1)!).laminas },
  'exp-corte': { nombre: 'Un corte', etiqueta: 'Corte', opciones: ['Izquierda y derecha', 'Solo el 0', 'Salteados'], hace: corte }, 'exp-grupos': { nombre: 'Hacer grupos', hace: () => grupos(3).laminas },
};
