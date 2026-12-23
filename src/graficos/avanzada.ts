// Gráficos de la sección 48: programación dinámica avanzada.
import { arbol, fila, type Estado, type T } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rejilla } from './red.ts';

type Celda = number | string;
/* 48.1: la subsecuencia palíndroma más larga */
export function palindromo(s: string): { r: number; laminas: Lamina[] } {
  const n = s.length, d: Celda[][] = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : ''))), l: Lamina[] = [], v = (i: number, j: number) => (i > j ? 0 : (d[i][j] as number)), foto = (frase: string, a = -1, b = -1, mira: string[] = []) => { const z = d.map((x) => [...x]); l.push({ html: rejilla(z, (i, j): Estado => (i === a && j === b ? 'actual' : mira.includes(`${i},${j}`) ? 'celeste' : j < i ? 'fuera' : z[i][j] === '' ? '' : 'encontrado'), { cab: [...s], lado: [...s], w: 48, h: 32 }), frase }); };
  foto('La fila dice dónde empieza el tramo, y la columna dónde acaba. Una letra sola ya se lee igual al revés: 1.');
  for (let g = 1; g < n; g++) for (let i = 0; i + g < n; i++) { const j = i + g, t = s.slice(i, j + 1); if (s[i] === s[j]) { d[i][j] = v(i + 1, j - 1) + 2; foto(`${t}: los extremos son iguales. Lo de dentro, ${v(i + 1, j - 1)}, más 2: ${d[i][j]}.`, i, j, [`${i + 1},${j - 1}`]); } else { d[i][j] = Math.max(v(i + 1, j), v(i, j - 1)); foto(`${t}: extremos distintos. Sobra uno: la mayor entre ${v(i + 1, j)} y ${v(i, j - 1)}.`, i, j, [`${i + 1},${j}`, `${i},${j - 1}`]); } }
  l.at(-1)!.frase += ` Respuesta: ${v(0, n - 1)}.`; return { r: v(0, n - 1), laminas: l };
}
/* 48.2: la fiesta */
export const HIJOS = [[1, 2], [3, 4], [5], [], [], []], ALEGRIA = [3, 9, 4, 2, 3, 8];
export function fiesta(): { con: number[]; sin: number[]; van: number[]; laminas: Lamina[] } {
  const con: number[] = [], sin: number[] = [], l: Lamina[] = [], mk = (i: number): T => ({ v: ALEGRIA[i], id: i, h: HIJOS[i].map(mk) }), t = mk(0), foto = (frase: string, hoy: number, van: number[] = []) => { const c = [...con], s = [...sin]; l.push({ html: arbol(t, { ancho: 105, paso: 62, lado: false, marca: (v) => (c[Number(v)] === undefined ? '' : `${c[Number(v)]} / ${s[Number(v)]}`), e: (v) => (Number(v) === hoy ? 'actual' : van.includes(Number(v)) ? 'encontrado' : van.length ? 'fuera' : HIJOS[hoy]?.includes(Number(v)) ? 'celeste' : c[Number(v)] !== undefined ? 'encontrado' : '') }), frase }); };
  foto('Una empresa. En cada círculo, lo que anima la fiesta esa persona. Nadie va si va su jefe directo.', -1);
  const va = (i: number): void => { HIJOS[i].forEach(va); con[i] = ALEGRIA[i] + HIJOS[i].reduce((a, h) => a + sin[h], 0); sin[i] = HIJOS[i].reduce((a, h) => a + Math.max(con[h], sin[h]), 0); foto(HIJOS[i].length ? `Si va: ${ALEGRIA[i]}${HIJOS[i].map((h) => ` + ${sin[h]}`).join('')} = ${con[i]}. Si no va, lo mejor de cada uno de abajo: ${HIJOS[i].map((h) => Math.max(con[h], sin[h])).join(' + ')}${HIJOS[i].length > 1 ? ` = ${sin[i]}` : ''}.` : `Sin nadie debajo: si va, ${con[i]}; si no va, 0.`, i); }; va(0);
  const van: number[] = [], baja = (i: number, puede: boolean): void => { const si = puede && con[i] > sin[i]; if (si) van.push(i); HIJOS[i].forEach((h) => baja(h, !si)); }; baja(0, true); foto(`La mejor fiesta: ${Math.max(con[0], sin[0])}. En verde, quién va.`, -1, van); return { con, sin, van, laminas: l };
}
/* 48.3: el viajante con grupos */
export const DIST = [[0, 4, 9, 7], [4, 0, 3, 8], [9, 3, 0, 2], [7, 8, 2, 0]];
export function viajante(D: number[][]): { r: number; laminas: Lamina[] } {
  const n = D.length, G = 1 << (n - 1), d: Celda[][] = Array.from({ length: G }, () => Array(n - 1).fill('')), l: Lamina[] = [], bits = (g: number) => g.toString(2).padStart(n - 1, '0'), orden = Array.from({ length: G - 1 }, (_, i) => i + 1), gente = (g: number) => lista([...Array(n - 1).keys()].filter((k) => g >> k & 1).map((k) => k + 1)), foto = (frase: string, a = -1, b = -1, mira: string[] = []) => { const z = d.map((x) => [...x]); l.push({ html: rejilla(orden.map((g) => z[g].map((x, k) => (g >> k & 1 ? x : '·'))), (f, k): Estado => (f + 1 === a && k === b ? 'actual' : mira.includes(`${f + 1},${k}`) ? 'celeste' : !((f + 1) >> k & 1) ? 'fuera' : z[f + 1][k] === '' ? '' : 'encontrado'), { cab: orden.slice(0, n - 1).map((_, k) => `acaba en ${k + 1}`), lado: orden.map(bits), w: 100, h: 32 }), frase }); };
  foto('Se sale de la ciudad 0. Cada fila es un grupo ya visitado, en bits: 011 son la 1 y la 2.');
  for (const g of orden) for (let k = 0; k < n - 1; k++) if (g >> k & 1) { const a = g ^ (1 << k); if (!a) { d[g][k] = D[0][k + 1]; foto(`Solo la ${k + 1}: se va directo desde la 0. ${d[g][k]}.`, g, k); continue; } const op = [...Array(n - 1).keys()].filter((q) => a >> q & 1).map((q) => ({ q, v: (d[a][q] as number) + D[q + 1][k + 1] })); d[g][k] = Math.min(...op.map((o) => o.v)); foto(`Visitadas ${gente(g)}, acabando en la ${k + 1}. ${op.map((o) => `Desde la ${o.q + 1}: ${d[a][o.q]} + ${D[o.q + 1][k + 1]}`).join('. ')}. Mejor ${d[g][k]}.`, g, k, op.map((o) => `${a},${o.q}`)); }
  const fin = [...Array(n - 1).keys()].map((k) => (d[G - 1][k] as number) + D[k + 1][0]), r = Math.min(...fin); foto(`Falta volver a la 0: ${fin.map((x, k) => `${d[G - 1][k]} + ${D[k + 1][0]}`).join(', ')}. La mejor vuelta: ${r}.`, -1, -1, [...Array(n - 1).keys()].map((k) => `${G - 1},${k}`)); return { r, laminas: l };
}
/* 48.4: números sin la cifra 4 */
export function sinCuatro(n: number): { r: number; laminas: Lamina[] } {
  const c = [...String(n)].map(Number), l: Lamina[] = [{ html: fila('límite', c), frase: `¿Cuántos números de 0 a ${n} no llevan ningún 4? Se decide cifra a cifra.` }]; let libres = 0, pegado = true; c.forEach((x, i) => { const a = libres, menores = Array.from({ length: x }, (_, k) => k).filter((k) => k !== 4).length; libres = a * 9 + (pegado ? menores : 0); const antes = pegado; pegado = pegado && x !== 4; l.push({ html: fila('límite', c, (k) => (k === i ? 'actual' : k < i ? 'encontrado' : '')) + rejilla([[libres, pegado ? 1 : 0]], (_, k) => (k ? (pegado ? 'celeste' : 'fuera') : 'encontrado'), { cab: ['ya por debajo', 'pegado al límite'], w: 150, h: 36 }), frase: `${a ? `Los ${a} que ya van por debajo ponen 9 cifras: ${a * 9}. ` : ''}${antes ? `El que va pegado puede bajar con ${menores} ${menores === 1 ? 'cifra' : 'cifras'} menores que ${x}.` : 'Ya no hay ninguno pegado.'}${antes && !pegado ? ' Y seguir pegado exige un 4: se acabó.' : ''}` }); }); const r = libres + (pegado ? 1 : 0); l.at(-1)!.frase += ` Total: ${libres}${pegado ? ' + 1' : ''}${pegado ? ` = ${r}` : ''}.`; return { r, laminas: l };
}
/* 48.5: una sola fila */
export function unaFila(bien: boolean): { r: number; laminas: Lamina[] } {
  const C = [[2, 3], [3, 4]], Q = 6, d = Array(Q + 1).fill(0) as number[], l: Lamina[] = [], cab = d.map((_, i) => `${i}`), foto = (frase: string, a = -1, b = -1) => { const z = [...d]; l.push({ html: rejilla([z], (_, c): Estado => (c === a ? 'actual' : c === b ? 'celeste' : z[c] ? 'encontrado' : ''), { cab, w: 54, h: 40 }), frase }); }; foto('Mochila de 6 kilos en una sola fila. Dos cajas: 2 kg que valen 3, y 3 kg que valen 4. Lo correcto es 7.');
  for (const [k, v] of C) { const cs = Array.from({ length: Q - k + 1 }, (_, i) => (bien ? Q - i : k + i)); for (const c of cs) { const con = v + d[c - k], a = d[c]; d[c] = Math.max(a, con); foto(`Caja de ${k} kg, columna ${c}: tenía ${a}. Con ella, ${v} + ${con - v} = ${con}. Queda ${d[c]}.`, c, c - k); } } l.push({ html: l.at(-1)!.html, frase: bien ? `Final: ${d[Q]}. Cada caja entró una vez.` : `Final: ${d[Q]}. Mal: ha metido la misma caja varias veces.` }); return { r: d[Q], laminas: l };
}
/* 48.6: el mejor de una ventana, con cola */
export const PREMIOS = [2, -1, -4, 3, -2, -5, 4];
export function saltos(xs: number[], k: number): { d: number[]; laminas: Lamina[] } {
  const d: number[] = [], cola: number[] = [], l: Lamina[] = [], foto = (frase: string, i: number, mira = -1) => { const z = [...d], q = [...cola]; l.push({ html: fila('premio', xs, (j) => (j === i ? 'actual' : '')) + fila('lo mejor al llegar', xs.map((_, j) => z[j] ?? ''), (j) => (j === i ? 'actual' : j === mira ? 'otro' : j < i && j >= i - k ? 'celeste' : j < i ? 'fuera' : '')) + fila('cola: casillas que aún pueden ganar', q, (j) => (j ? '' : 'encontrado')), frase }); };
  xs.forEach((x, i) => { while (cola.length && cola[0] < i - k) cola.shift(); const m = cola[0]; d[i] = x + (i ? d[m] : 0); const quita: number[] = []; while (cola.length && d[cola.at(-1)!] <= d[i]) quita.push(cola.pop()!); cola.push(i); foto(`${i ? `La primera de la cola es la casilla ${m}, con ${d[m]}. ${d[m]} ${x < 0 ? '−' : '+'} ${Math.abs(x)} = ${String(d[i]).replace('-', '−')}.` : `Se empieza con ${x}.`}${quita.length ? ` Salen de la cola las que valen menos: ${lista(quita.reverse())}.` : ''}`, i, m); }); l.at(-1)!.frase += ` Respuesta: ${d.at(-1)}.`; return { d, laminas: l };
}
export const avanzada: Record<string, Dibujo> = {
  'ava-tramos': { nombre: 'El palíndromo escondido', etiqueta: 'Palabra', opciones: ['CARACOL', 'MANZANA'], hace: (o) => palindromo(o).laminas }, 'ava-fiesta': { nombre: 'La fiesta de la empresa', hace: () => fiesta().laminas }, 'ava-viajante': { nombre: 'Grupos de ciudades', hace: () => viajante(DIST).laminas }, 'ava-cifras': { nombre: 'Cifra a cifra', etiqueta: 'Límite', opciones: ['325', '2745', '99999'], hace: (o) => sinCuatro(Number(o)).laminas },
  'ava-fila': { nombre: 'Una sola fila', etiqueta: 'Sentido', opciones: ['De derecha a izquierda', 'De izquierda a derecha'], hace: (o) => unaFila(o === 'De derecha a izquierda').laminas }, 'ava-cola': { nombre: 'Saltos de hasta 3', hace: () => saltos(PREMIOS, 3).laminas },
};
