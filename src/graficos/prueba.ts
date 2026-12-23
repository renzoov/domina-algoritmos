// Gráficos de la sección 45: probar, seguir y deshacer.
import { arbol, fila, operacion, type Estado, type T } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { rejilla } from './red.ts';

/** Un árbol de decisiones ya recorrido: cada paso apunta qué nodos había y en qué estado */
type Nodo = Omit<T, 'h'> & { id: number; h: Nodo[] };
function dibuja(raiz: Nodo, ancho: number, paso: number, denso = false) {
  const est: Record<number, Estado> = {}, l: Lamina[] = [];
  return { est, l, foto: (frase: string, hoy: number, arriba = '') => { const e = { ...est }; l.push({ html: arriba + arbol(raiz, { ancho, paso, denso, e: (v) => (Number(v) === hoy ? 'actual' : e[Number(v)] ?? 'fuera') }), frase }); } };
}
/* 45.1: claves de 3 bits sin dos unos seguidos */
export function sinUnos(): { claves: string[]; laminas: Lamina[] } {
  let id = 0; const mk = (t: string): Nodo => ({ v: t || '·', id: id++, h: t.length === 3 || t.endsWith('11') ? [] : [mk(t + '0'), mk(t + '1')] }), r = mk(''), d = dibuja(r, 46, 54), claves: string[] = [];
  const va = (n: Nodo): void => { const t = String(n.v); if (t.endsWith('11')) { d.est[n.id] = 'aviso'; d.foto(`${t}: dos unos seguidos. No sirve, y nada de lo que cuelgue servirá. Se vuelve atrás.`, -1); return; } d.est[n.id] = 'celeste'; if (t.length === 3) { claves.push(t); d.est[n.id] = 'encontrado'; d.foto(`${t}: completa y válida. Se apunta y se vuelve atrás.`, -1); return; } d.foto(t === '·' ? 'Todavía no se ha elegido nada.' : `Se elige ${t.at(-1)}. De momento, ${t}.`, n.id); n.h.forEach(va); };
  va(r); d.foto(`Terminado: ${claves.length} claves. En amarillo, los caminos abandonados.`, -1); return { claves, laminas: d.l };
}
/* 45.2 */
const NOM = ['pan', 'uva', 'sal'];
export function subconjuntos(): { r: string[]; laminas: Lamina[] } {
  let id = 0; const mk = (k: number, ll: string[]): Nodo & { ll: string[] } => ({ v: ll.map((x) => x[0]).join('') || '·', id: id++, ll, h: k === 3 ? [] : [mk(k + 1, [...ll, NOM[k]]), mk(k + 1, ll)] }) as Nodo & { ll: string[] }, r = mk(0, []), d = dibuja(r, 46, 54), sal: string[] = [];
  const va = (n: Nodo & { ll: string[] }, k: number): void => { const bolsa = fila('bolsa', n.ll); if (k === 3) { sal.push(n.ll.join(' ')); d.est[n.id] = 'encontrado'; d.foto(`Las tres decisiones tomadas: ${n.ll.length ? n.ll.join(' y ') : 'la bolsa vacía'}. Van ${sal.length}.`, -1, bolsa); return; } d.est[n.id] = 'celeste'; d.foto(k === 0 ? 'Tres cosas. Para cada una: ¿la llevo o no?' : `¿Llevo ${NOM[k]}? Izquierda, sí. Derecha, no.`, n.id, bolsa); n.h.forEach((x) => va(x as Nodo & { ll: string[] }, k + 1)); };
  va(r, 0); return { r: sal, laminas: d.l };
}
/* 45.3 */
export function permutaciones(): { r: string[]; laminas: Lamina[] } {
  const L = ['A', 'B', 'C']; let id = 0; const mk = (t: string): Nodo => ({ v: t || '·', id: id++, h: L.filter((x) => !t.includes(x)).map((x) => mk(t + x)) }), r = mk(''), d = dibuja(r, 56, 54), sal: string[] = [];
  const va = (n: Nodo): void => { const t = n.v === '·' ? '' : String(n.v), us = fila('letras', L, (i) => (t.includes(L[i]) ? 'fuera' : 'celeste')); if (t.length === 3) { sal.push(t); d.est[n.id] = 'encontrado'; d.foto(`${t}. No quedan letras: un orden completo. Van ${sal.length}.`, -1, us); return; } d.est[n.id] = 'celeste'; d.foto(t ? `Empieza por ${t}. En azul, las que quedan libres.` : 'Tres letras libres para el primer sitio.', n.id, us); n.h.forEach(va); };
  va(r); return { r: sal, laminas: d.l };
}
/* 45.4 */
export function combinaciones(): { r: string[]; laminas: Lamina[] } {
  let id = 0; const mk = (t: number[], d: number): Nodo => ({ v: t.join('') || '·', id: id++, h: t.length === 2 ? [] : Array.from({ length: 4 - d + 1 }, (_, i) => mk([...t, d + i], d + i + 1)) }), r = mk([], 1), d = dibuja(r, 60, 60), sal: string[] = [];
  const va = (n: Nodo): void => { const t = n.v === '·' ? '' : String(n.v); if (t.length === 2) { sal.push(t); d.est[n.id] = 'encontrado'; d.foto(`${t[0]} y ${t[1]}. Van ${sal.length}.`, -1); return; } if (t && !n.h.length) { d.est[n.id] = 'aviso'; d.foto(`${t}: detrás no queda nadie. No se puede completar.`, -1); return; } d.est[n.id] = 'celeste'; d.foto(t ? `El primero es ${t}. El segundo tiene que ser mayor.` : 'Elegir 2 de 4 personas, siempre en orden creciente.', n.id); n.h.forEach(va); };
  va(r); return { r: sal, laminas: d.l };
}
/* 45.5 */
export function reinas(n: number): { sol: number[]; pruebas: number; laminas: Lamina[] } {
  const c: number[] = [], l: Lamina[] = []; let pruebas = 0;
  const foto = (frase: string, mala?: [number, number], ch?: number) => { const q = [...c]; l.push({ html: rejilla(Array.from({ length: n }, (_, f) => Array.from({ length: n }, (_, k) => (q[f] === k ? 'R' : mala && mala[0] === f && mala[1] === k ? 'x' : ''))), (f, k) => (mala && mala[0] === f && mala[1] === k ? 'aviso' : ch === f && q[f] === k ? 'otro' : q[f] === k ? (q.length === n ? 'encontrado' : 'actual') : (f + k) % 2 ? 'fuera' : ''), { cab: Array.from({ length: n }, (_, k) => String(k)), lado: Array.from({ length: n }, (_, f) => String(f)), w: 48, h: 44 }), frase }); };
  const va = (f: number): boolean => { if (f === n) return true; for (let k = 0; k < n; k++) { pruebas++; const ch = c.findIndex((q, g) => q === k || Math.abs(q - k) === f - g); if (ch >= 0) { foto(`Fila ${f}, columna ${k}: la ataca la reina de la fila ${ch}.`, [f, k], ch); continue; } c.push(k); foto(c.length === n ? `Fila ${f}, columna ${k}: libre. ${n} reinas y ninguna se ataca, en ${pruebas} intentos.` : `Fila ${f}, columna ${k}: libre. Se pone la reina.`); if (va(f + 1)) return true; c.pop(); foto(`Con la reina en la columna ${k} no hubo manera de seguir. Se quita de la fila ${f}.`); } return false; };
  foto('Una reina por fila. Se prueba columna a columna.'); va(0); return { sol: c, pruebas, laminas: l };
}
/* 45.6 */
export const MINI = [[1, 0, 0, 0], [0, 0, 3, 0], [0, 4, 0, 0], [0, 0, 0, 2]];
export function sudoku(): { t: number[][]; laminas: Lamina[] } {
  const t = MINI.map((f) => [...f]), l: Lamina[] = [], foto = (frase: string, hoy?: [number, number], mal = false) => { const z = t.map((f) => [...f]); l.push({ html: rejilla(z.map((f) => f.map((x) => x || '')), (f, c) => (hoy && hoy[0] === f && hoy[1] === c ? (mal ? 'aviso' : 'actual') : MINI[f][c] ? 'celeste' : z[f][c] ? 'encontrado' : (Math.floor(f / 2) + Math.floor(c / 2)) % 2 ? 'fuera' : ''), { w: 48, h: 44 }), frase }); };
  const vale = (f: number, c: number, x: number) => t.every((q, i) => q[c] !== x && t[f][i] !== x && t[f - (f % 2) + (i >> 1)][c - (c % 2) + (i % 2)] !== x);
  const va = (): boolean => { for (let f = 0; f < 4; f++) for (let c = 0; c < 4; c++) if (!t[f][c]) { const op = [1, 2, 3, 4].filter((x) => vale(f, c, x)); if (!op.length) { foto('Aquí no cabe ningún número. Alguna decisión anterior era mala: se vuelve atrás.', [f, c], true); return false; } for (const x of op) { t[f][c] = x; foto(op.length === 1 ? `Aquí solo cabe el ${x}.` : `Aquí caben ${op.slice(0, -1).join(', ')} y ${op.at(-1)}. Se prueba el ${x}.`, [f, c]); if (va()) return true; t[f][c] = 0; } return false; } return true; };
  foto('Un sudoku de 4 × 4: del 1 al 4 en cada fila, columna y cuadro.'); va(); foto('Lleno, y sin repetir nada.'); return { t, laminas: l };
}
/* 45.7: grupos que suman 9 con 7, 5, 4, 2 */
export const PESOS = [7, 5, 4, 2];
export function suma(poda: boolean): { nodos: number; laminas: Lamina[]; r: number[][] } {
  let id = 0, nodos = 0; const M = 9, r: number[][] = [], mk = (k: number, s: number): Nodo => ({ v: s, id: id++, h: k === 4 ? [] : [mk(k + 1, s + PESOS[k]), mk(k + 1, s)] }), raiz = mk(0, 0), d = dibuja(raiz, 27, 58, true);
  const va = (n: Nodo, k: number, s: number, g: number[]): void => { nodos++; const resto = PESOS.slice(k).reduce((a, b) => a + b, 0); if (s === M && poda) { r.push(g); d.est[n.id] = 'encontrado'; d.foto(`${g.join(' + ')} = 9. Encontrado: no hace falta seguir.`, -1); return; } if (poda && s > M) { d.est[n.id] = 'aviso'; d.foto(`${s} ya se pasa de 9. Se corta la rama entera.`, -1); return; } if (poda && s + resto < M) { d.est[n.id] = 'aviso'; d.foto(`${s}, y quedan ${resto}: ni cogiéndolo todo se llega a 9. Se corta.`, -1); return; } if (k === 4) { d.est[n.id] = s === M ? 'encontrado' : 'celeste'; if (s === M) r.push(g); return; } d.est[n.id] = 'celeste'; if (poda) d.foto(k ? `Suma ${s}. ¿Se coge el ${PESOS[k]}?` : 'Izquierda, se coge. Derecha, no. Números: 7, 5, 4 y 2.', n.id); n.h.forEach((x, i) => va(x, k + 1, i ? s : s + PESOS[k], i ? g : [...g, PESOS[k]])); if (!poda && k <= 1) d.foto(k ? `Recorrida la mitad ${s ? 'izquierda' : 'derecha'}, hasta el último nivel.` : `El árbol entero: ${nodos} nodos.`, -1); };
  va(raiz, 0, 0, []); if (poda) d.foto(`${nodos} nodos visitados en vez de 31, y las mismas soluciones.`, -1); return { nodos, laminas: d.l, r };
}
/* 45.8: mochila 0-1 con cota */
export const CAJAS: [number, number][] = [[40, 2], [60, 4], [50, 5], [18, 6]];
export function acota(): { mejor: number; nodos: number; laminas: Lamina[] } {
  const Q = 10, l: Lamina[] = [], filas: (string | number)[][] = [], est: Estado[] = []; let mejor = 0, nodos = 0;
  const cota = (k: number, v: number, q: number) => { for (; k < 4; k++) { const [a, p] = CAJAS[k]; if (p > q) return v + (a * q) / p; v += a; q -= p; } return v; }, foto = (frase: string) => { const f = filas.map((x) => [...x]), e = [...est]; l.push({ html: operacion(`mejor ${mejor}`) + rejilla(f.slice(-6), (i) => e.slice(-6)[i], { cab: ['llevo', 'valor', 'techo'], w: 118, h: 30 }), frase }); };
  const va = (k: number, v: number, q: number, g: string): void => { nodos++; const c = cota(k, v, q); est.forEach((x, i) => { if (x === 'actual') est[i] = ''; }); filas.push([g || 'nada', v, c]); est.push('actual'); if (v > mejor) { mejor = v; foto(`Valor ${v}: es lo mejor de momento. El techo de esta rama es ${c}.`); } else if (c <= mejor) { est[est.length - 1] = 'aviso'; foto(`${g ? `Con ${[...g].join(' y ')}` : 'Con nada'} y sin ${'ABCD'[k - 1]}, el techo es ${c}. Ni con suerte se pasa de ${mejor}: rama cortada.`); return; } else foto(nodos === 1 ? `Al empezar, el techo es ${c}: la mochila que se puede partir.` : `Techo ${c}, mayor que ${mejor}. Merece la pena mirar.`); if (k === 4 || c <= mejor) return; if (CAJAS[k][1] <= q) va(k + 1, v + CAJAS[k][0], q - CAJAS[k][1], g + 'ABCD'[k]); va(k + 1, v, q, g); };
  va(0, 0, Q, ''); foto(`Terminado: ${mejor}, con solo ${nodos} nodos de 31.`); return { mejor, nodos, laminas: l };
}
export const prueba: Record<string, Dibujo> = {
  'pru-claves': { nombre: 'Elegir, seguir y deshacer', hace: () => sinUnos().laminas }, 'pru-grupos': { nombre: 'Llevar o no llevar', hace: () => subconjuntos().laminas }, 'pru-ordenes': { nombre: 'Todos los órdenes', hace: () => permutaciones().laminas }, 'pru-parejas': { nombre: 'Elegir 2 de 4', hace: () => combinaciones().laminas },
  'pru-reinas': { nombre: 'Colocar las reinas', etiqueta: 'Tablero', opciones: ['4 reinas', '5 reinas'], hace: (o) => reinas(Number(o[0])).laminas }, 'pru-sudoku': { nombre: 'Rellenar el sudoku', hace: () => sudoku().laminas }, 'pru-poda': { nombre: 'Sumar 9', etiqueta: 'Manera', opciones: ['Con poda', 'Sin poda'], hace: (o) => suma(o === 'Con poda').laminas }, 'pru-techo': { nombre: 'Cortar por el techo', hace: () => acota().laminas },
};
