// Gráficos de la sección 54: expresiones regulares por dentro. Cada lámina sale de ejecutar el autómata.
import { arbol, fila, operacion, recorre, type Estado, type T } from './arboles.ts';
import { AMARILLO, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { COLOR, lista, rotulo } from './red.ts';

/** Una flecha: desde, letra y hasta. La letra vacía es un paso gratis */
type Flecha = [number, string, number];
interface Auto { n: [number, number][]; nombres?: string[]; f: Flecha[]; fin: number[]; alto: number }
/** Estados y flechas. Las que no van a la derecha se curvan; un lazo sale por arriba. El final lleva doble círculo */
export function auto(a: Auto, e: (i: number) => Estado = () => '', viva: (k: number) => boolean = () => false): string {
  const r = 17, punta = (x: number, y: number, ux: number, uy: number, c: string) => `<path d="M${x} ${y}L${x - ux * 9 - uy * 5} ${y - uy * 9 + ux * 5}L${x - ux * 9 + uy * 5} ${y - uy * 9 - ux * 5}Z" fill="${c}"/>`, texto = (x: number, y: number, t: string, c: string) => (t ? `<text x="${x}" y="${y}" font-size="13" fill="${c}" stroke="#0b0712" stroke-width="5" paint-order="stroke">${t}</text>` : '');
  const flechas = a.f.map(([p, t, q], k) => {
    const [x1, y1] = a.n[p], [x2, y2] = a.n[q], c = viva(k) ? LIMA : VIOLETA, w = viva(k) ? 4 : 2.2, linea = (d: string) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${t ? '' : ' stroke-dasharray="5 4"'}/>`;
    if (p === q) return `${linea(`M${x1 - 9} ${y1 - r + 2}C${x1 - 26} ${y1 - 52} ${x1 + 26} ${y1 - 52} ${x1 + 11} ${y1 - r - 5}`)}${punta(x1 + 8, y1 - r + 2, -0.35, 0.94, c)}${texto(x1, y1 - 48, t, c === LIMA ? LIMA : '#fff')}`;
    const largo = Math.min(150, Math.abs(x2 - x1) * 0.52), curva = x2 < x1 ? largo : y1 === y2 && x2 - x1 > 200 ? -largo : 0, mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + curva, d1 = Math.hypot(mx - x1, my - y1), d2 = Math.hypot(x2 - mx, y2 - my), ux = (x2 - mx) / d2, uy = (y2 - my) / d2;
    return `${linea(`M${x1 + (mx - x1) / d1 * r} ${y1 + (my - y1) / d1 * r}Q${mx} ${my} ${x2 - ux * (r + 7)} ${y2 - uy * (r + 7)}`)}${punta(x2 - ux * r, y2 - uy * r, ux, uy, c)}${texto(mx, (y1 + y2) / 2 + curva / 2 + (curva > 0 ? 11 : -10), t, c === LIMA ? LIMA : '#fff')}`;
  }).join('');
  const nodos = a.n.map(([x, y], i) => { const k = e(i), c = COLOR[k]; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c ?? '#1f1433'}" stroke="${VIOLETA}" stroke-width="2.5"/>${a.fin.includes(i) ? `<circle cx="${x}" cy="${y}" r="${r - 4.5}" fill="none" stroke="${c ? '#0b0712' : AMARILLO}" stroke-width="2"/>` : ''}<text x="${x}" y="${y}" font-size="13" fill="${c ? '#0b0712' : '#fff'}">${a.nombres?.[i].length === 1 ? a.nombres[i] : i}</text>${a.nombres && a.nombres[i].length > 1 ? `<text x="${x}" y="${y + r + 12}" font-size="12" fill="${AMARILLO}">${a.nombres[i]}</text>` : ''}`; }).join('');
  return svg(`0 0 430 ${a.alto}`, flechas + nodos, 'mapa');
}
const leido = (t: string, i: number) => fila('texto', [...t], (k) => (k === i ? 'actual' : k < i ? 'fuera' : ''));

/* 54.1 */
const ENTERO: Auto = { n: [[60, 90], [215, 90], [370, 90]], nombres: ['inicio', 'signo', 'número'], f: [[0, '+ −', 1], [1, '0-9', 2], [0, '0-9', 2], [2, '0-9', 2]], fin: [2], alto: 135 };
export function entero(t: string): { ok: boolean; laminas: Lamina[] } {
  const l: Lamina[] = [{ html: auto(ENTERO, (i) => (i ? '' : 'actual')) + leido(t, -1), frase: 'Se empieza en «inicio». Cada carácter sigue una flecha. Solo el del doble círculo es final.' }]; let s = 0;
  for (let i = 0; i < t.length; i++) { const c = t[i], tipo = /\d/.test(c) ? '0-9' : '+ −', k = ENTERO.f.findIndex(([p, x]) => p === s && x === tipo); if (k < 0) { l.push({ html: auto(ENTERO, (x) => (x === s ? 'otro' : '')) + leido(t, i), frase: `Desde «${ENTERO.nombres![s]}» no hay ninguna flecha para ${c}. Rechazado.` }); return { ok: false, laminas: l }; } s = ENTERO.f[k][2]; l.push({ html: auto(ENTERO, (x) => (x === s ? 'actual' : ''), (x) => x === k) + leido(t, i), frase: `Llega ${c}: se pasa a «${ENTERO.nombres![s]}».` }); }
  const ok = ENTERO.fin.includes(s); l.push({ html: auto(ENTERO, (x) => (x === s ? (ok ? 'encontrado' : 'otro') : '')) + leido(t, t.length), frase: ok ? 'Se acabó el texto en un estado final: aceptado.' : `Se acabó el texto en «${ENTERO.nombres![s]}», que no es final: rechazado.` }); return { ok, laminas: l };
}
/* 54.2 */
export function thompson(): Lamina[] {
  const una = (c: string): Auto => ({ n: [[140, 70], [290, 70]], f: [[0, c, 1]], fin: [1], alto: 120 }), f = (a: Auto, p: string, frase: string, nuevos: number[] = []): Lamina => ({ html: operacion(p) + auto(a, (i) => (nuevos.includes(i) ? 'actual' : '')), frase });
  const o: Auto = { n: [[50, 90], [150, 40], [150, 140], [280, 40], [280, 140], [380, 90]], f: [[0, '', 1], [0, '', 2], [1, 'a', 3], [2, 'b', 4], [3, '', 5], [4, '', 5]], fin: [5], alto: 180 };
  const e: Auto = { n: [[85, 90], [160, 45], [160, 135], [255, 45], [255, 135], [330, 90], [25, 90], [405, 90]], f: [[0, '', 1], [0, '', 2], [1, 'a', 3], [2, 'b', 4], [3, '', 5], [4, '', 5], [6, '', 0], [5, '', 6], [6, '', 7]], fin: [7], alto: 190 };
  return [f(una('a'), 'a', 'Una letra: dos estados y una flecha.', [0, 1]), f(una('b'), 'b', 'La b, igual.', [0, 1]), f(o, 'a|b', 'Una u otra: un inicio nuevo que lleva a las dos, y un final nuevo. Las flechas a trazos son gratis: no gastan letra.', [0, 5]), f(e, '(a|b)*', 'Cero o más veces: una flecha gratis que vuelve al principio, y otra que se lo salta todo.', [6, 7]), f({ ...e, n: e.n.map(([x, y]): [number, number] => [x * 0.78, y]).concat([[405, 90]]), f: [...e.f, [7, 'c', 8]], fin: [8] }, '(a|b)*c', 'Una detrás de otra: el final de la primera se une al principio de la segunda. Terminado.', [7, 8])];
}
/* 54.3 */
const NO: Auto = { n: [[70, 80], [215, 80], [360, 80]], f: [[0, 'a, b', 0], [0, 'a', 1], [1, 'b', 2]], fin: [2], alto: 115 };
const SI: Auto = { n: [[70, 90], [215, 90], [360, 90]], nombres: ['{0}', '{0,1}', '{0,2}'], f: [[0, 'b', 0], [0, 'a', 1], [1, 'a', 1], [1, 'b', 2], [2, 'a', 1], [2, 'b', 0]], fin: [2], alto: 185 };
export function conjuntos(t: string, det: boolean): { ok: boolean; laminas: Lamina[] } {
  const a = det ? SI : NO, l: Lamina[] = []; let s = [0]; l.push({ html: auto(a, (i) => (i ? '' : 'actual')) + leido(t, -1), frase: det ? 'Cada estado es un conjunto de los de antes. De cada uno sale una sola flecha por letra.' : 'Desde el 0, con una a, se puede seguir en el 0 o pasar al 1. Se hacen las dos cosas a la vez.' });
  for (let i = 0; i < t.length; i++) { const k = a.f.map((x, j) => (s.includes(x[0]) && x[1].includes(t[i]) ? j : -1)).filter((j) => j >= 0); s = [...new Set(k.map((j) => a.f[j][2]))].sort(); const z = s; l.push({ html: auto(a, (x) => (z.includes(x) ? 'actual' : ''), (j) => k.includes(j)) + leido(t, i), frase: det ? `Llega ${t[i]}: se pasa a ${a.nombres![s[0]]}.` : `Llega ${t[i]}: ahora se puede estar en ${lista(s)}.` }); }
  const ok = s.some((x) => a.fin.includes(x)); l.push({ html: auto(a, (x) => (s.includes(x) ? (a.fin.includes(x) ? 'encontrado' : 'otro') : '')) + leido(t, t.length), frase: ok ? 'Uno de los estados encendidos es final: aceptado.' : 'Ninguno de los encendidos es final: rechazado.' }); return { ok, laminas: l };
}
/* 54.4 */
export function retroceso(n: number): { pasos: number; laminas: Lamina[] } {
  let k = 0; const orden: (string | number)[] = [], cons = (i: number, id: string): T => { const h: T[] = []; for (let f = n; f > i; f--) { const x = `${id}.${f}`; orden.push(x); h.push(cons(f, x)); } return { v: i === n ? '✗' : n - i, id, h }; }, t = cons(0, 'r'), total = orden.length, l: Lamina[] = [];
  let nodos = 0; recorre(t, () => nodos++); k = total;
  const foto = (hasta: number, frase: string) => l.push({ html: operacion(`${hasta} pasos`) + rotulo(`${'a'.repeat(n)}!`) + arbol(t, { denso: true, paso: 48, ancho: 40, e: (v) => { const p = orden.indexOf(v); return p < 0 ? '' : p === hasta - 1 ? 'actual' : p < hasta ? 'otro' : 'fuera'; } }), frase });
  foto(0, `(a+)+b con ${n} aes y ninguna b. Cada nodo dice cuántas aes quedan por repartir. Cada rama, cuántas toma el siguiente grupo.`); for (let p = 1; p <= total; p++) foto(p, p === 1 ? 'Primero, un grupo con todas. Falta la b: falla.' : p === total ? `Probadas todas las maneras de repartir: ${total}. Con una a más, serían ${2 * total + 1}.` : 'Falla. Se vuelve atrás y se reparten de otra manera.'); return { pasos: k, laminas: l };
}
/* 54.5 */
const PIEZAS: Record<string, [string, string][]> = {
  '\\d{4}-\\d{2}': [['\\d', 'Una cifra.'], ['{4}', 'Lo de delante, cuatro veces.'], ['-', 'Un guion, tal cual.'], ['\\d', 'Otra cifra.'], ['{2}', 'Dos veces.']],
  '^[A-Z]\\w*$': [['^', 'El principio del texto.'], ['[A-Z]', 'Una letra de la A a la Z.'], ['\\w', 'Una letra, una cifra o un guion bajo.'], ['*', 'Cero o más veces.'], ['$', 'El final del texto.']],
  'https?://\\S+': [['http', 'Estas cuatro letras.'], ['s', 'Una s…'], ['?', '…que puede faltar.'], ['://', 'Estos tres signos.'], ['\\S', 'Cualquier cosa menos un espacio.'], ['+', 'Una vez o más.']],
};
const piezas = (o: string): Lamina[] => [{ html: operacion(o) + fila('piezas', PIEZAS[o].map((x) => x[0])), frase: 'Se lee pieza a pieza, de izquierda a derecha.' }, ...PIEZAS[o].map(([, d], i) => ({ html: operacion(o) + fila('piezas', PIEZAS[o].map((x) => x[0]), (k) => (k === i ? 'actual' : k < i ? 'encontrado' : '')), frase: d }))];
export const automatas: Record<string, Dibujo> = {
  'aut-entero': { nombre: '¿Es un número entero?', etiqueta: 'Texto', opciones: ['-42', '4-2', '-'], hace: (o) => entero(o).laminas },
  'aut-thompson': { nombre: 'De (a|b)*c a un autómata', hace: thompson },
  'aut-conjuntos': { nombre: 'Textos que acaban en ab', etiqueta: 'Autómata', opciones: ['No determinista, con aab', 'No determinista, con aba', 'Determinista, con aab'], hace: (o) => conjuntos(o.slice(-3), o.startsWith('D')).laminas },
  'aut-retroceso': { nombre: 'Todas las maneras de repartir', etiqueta: 'Letras a', opciones: ['3', '4'], hace: (o) => retroceso(Number(o)).laminas },
  'aut-piezas': { nombre: 'Leer una expresión regular', etiqueta: 'Expresión', opciones: Object.keys(PIEZAS), hace: piezas },
};
