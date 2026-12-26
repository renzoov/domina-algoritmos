// Gráficos de la sección 53: cadenas avanzadas. Cada lámina sale de ejecutar el algoritmo.
import { arbol, fila, hilera, operacion, type Estado, type T } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rejilla } from './red.ts';

export const ordenados = (t: string) => [...t].map((_, i) => i).sort((a, b) => (t.slice(a) < t.slice(b) ? -1 : 1));
/** Una fila por sufijo: delante, la posición donde empieza; después, sus letras */
const escalera = (t: string, s: number[], e: (k: number, c: number) => Estado, extra?: (k: number) => string) => rejilla(s.map((i) => [...t.slice(i).padEnd(t.length, ' ')]), (k, c) => (c < t.length - s[k] ? e(k, c) : 'fuera'), { lado: s.map((i, k) => `${extra ? `${extra(k)} · ` : ''}${i}`), w: 38, h: 30 });

/* 53.1 */
export function sufijos(t: string, p: string): { s: number[]; donde: number[]; laminas: Lamina[] } {
  const s = ordenados(t), l: Lamina[] = [{ html: escalera(t, [...t].map((_, i) => i), () => ''), frase: `Los ${t.length} sufijos de «${t}»: uno desde cada posición. El número de delante dice dónde empieza.` }, { html: escalera(t, s, (_, c) => (c ? '' : 'celeste')), frase: `Los mismos, en orden alfabético. Los números de delante forman el arreglo: ${s.join(', ')}.` }];
  let a = 0, b = t.length; while (a < b) { const m = (a + b) >> 1, x = t.slice(s[m], s[m] + p.length), [A, B] = [a, b]; if (x >= p) b = m; else a = m + 1; l.push({ html: escalera(t, s, (k, c) => (k === m ? (c < p.length ? 'actual' : '') : k < A || k >= B ? 'fuera' : '')), frase: `Buscar «${p}». En medio está «${t.slice(s[m])}»: empieza por «${x}», que va ${x < p ? 'antes: se sigue debajo' : x === p ? 'justo ahí: puede haber otro antes' : 'después: se sigue encima'}.` }); }
  const donde: number[] = []; for (let k = a; k < s.length && t.startsWith(p, s[k]); k++) donde.push(s[k]);
  l.push({ html: escalera(t, s, (k, c) => (donde.includes(s[k]) && c < p.length ? 'encontrado' : '')), frase: donde.length ? `Los que empiezan por «${p}» están juntos. Posiciones ${lista(donde)}.` : `Ninguno empieza por «${p}»: no está.` }); return { s, donde: donde.sort((x, y) => x - y), laminas: l };
}
/* 53.2 */
export function lcp(t: string): { r: number[]; laminas: Lamina[] } {
  const s = ordenados(t), n = t.length, puesto: number[] = [], r: (number | null)[] = Array(n).fill(null), l: Lamina[] = []; s.forEach((i, k) => { puesto[i] = k; });
  const foto = (frase: string, k = -1, h = 0) => { const z = [...r]; l.push({ html: escalera(t, s, (f, c) => ((f === k || f === k - 1) && c < h ? 'encontrado' : f === k ? 'actual' : f === k - 1 ? 'celeste' : ''), (f) => (z[f] === null ? '?' : String(z[f]))), frase }); };
  foto('Delante de cada sufijo irá cuántas letras comparte con el de encima. Se calculan en el orden del texto.'); let h = 0;
  for (let i = 0; i < n; i++) { const k = puesto[i]; if (!k) { r[0] = 0; h = 0; foto(`«${t.slice(i)}» es el primero: no tiene a nadie encima. 0.`, 0); continue; } const j = s[k - 1], sabe = h; while (i + h < n && j + h < n && t[i + h] === t[j + h]) h++; r[k] = h; foto(`«${t.slice(i)}» con «${t.slice(j)}»: ${h}.${sabe ? ` Ya se sabía que al menos ${sabe}: no se ${sabe > 1 ? 'vuelven' : 'vuelve'} a mirar.` : ''}`, k, h); h = Math.max(0, h - 1); }
  foto(`Terminado: ${r.join(', ')}. El mayor, ${Math.max(...(r as number[]))}, es lo que mide el trozo repetido más largo.`); return { r: r as number[], laminas: l };
}
/* 53.3 */
export function trie(t: string): { nodos: number; laminas: Lamina[] } {
  type N = { v: string; id: string; h: N[]; n: number }; const r: N = { v: '·', id: 'raiz', h: [], n: 0 }, l: Lamina[] = []; let nodos = 0;
  const copia = (x: N): T => ({ v: x.v, id: x.id, h: x.h.map(copia) }), veces = new Map<string, number>(), pinta = (cam: string[], nuevos: string[]) => { const v = new Map(veces); return arbol(copia(r), { ancho: 110, paso: 46, lado: true, e: (id) => (nuevos.includes(String(id)) ? 'actual' : cam.includes(String(id)) ? 'celeste' : ''), marca: (id) => String(v.get(String(id)) ?? '') }); };
  l.push({ html: arbol({ v: '·' }) + fila('texto', [...t]), frase: `Se mete cada sufijo de «${t}» en un trie. El número al lado de un nodo dirá cuántos pasan por él.` });
  for (let i = 0; i < t.length; i++) { let x = r; const cam: string[] = [], nue: string[] = []; for (const c of t.slice(i)) { let h = x.h.find((y) => y.v === c); if (!h) { h = { v: c, id: x.id + c, h: [], n: 0 }; x.h.push(h); nue.push(h.id); nodos++; } h.n++; veces.set(h.id, h.n); cam.push(h.id); x = h; } l.push({ html: pinta(cam, nue), frase: `«${t.slice(i)}»: ${nue.length ? `${nue.length} ${nue.length > 1 ? 'nodos nuevos' : 'nodo nuevo'}` : 'el camino ya existía, solo suma 1'}.` }); }
  l.push({ html: pinta([], []), frase: `${nodos} nodos: uno por cada trozo distinto. Y el número de un nodo dice cuántas veces sale ese trozo.` }); return { nodos, laminas: l };
}
function comprimido(): Lamina[] {
  const t: T = { v: '·', h: [{ v: '$', id: '6' }, { v: 'a', id: 'a', h: [{ v: '$', id: '5' }, { v: 'na', id: 'ana', h: [{ v: '$', id: '3' }, { v: 'na$', id: '1' }] }] }, { v: 'ban…$', id: '0' }, { v: 'na', id: 'na', h: [{ v: '$', id: '4' }, { v: 'na$', id: '2' }] }] }, hojas = '0123456', f = (frase: string, on: string[] = [], n = false): Lamina => ({ html: arbol(t, { ancho: 64, paso: 62, e: (v) => (on.includes(String(v)) ? 'actual' : ''), marca: (v) => (n && String(v).length === 1 && hojas.includes(String(v)) ? String(v) : '') }), frase });
  return [f('Los nodos con un solo hijo se han unido. El signo $ marca el final del texto, para que cada sufijo acabe en su propia hoja.'), f('Las hojas: 7, una por sufijo. Debajo, dónde empieza cada uno.', [...hojas], true), f('Buscar «ana»: se baja por «a» y por «na».', ['a', 'ana'], true), f('Debajo quedan las hojas 3 y 1: «ana» está en esas dos posiciones.', ['1', '3'], true)];
}
/* 53.4 */
export function manacher(x: string): { r: number[]; mejor: string; laminas: Lamina[] } {
  const t = `|${[...x].join('|')}|`, r: number[] = [], l: Lamina[] = []; let c = 0, d = 0;
  const foto = (frase: string, i = -1, esp = -1) => { const z = [...r]; l.push({ html: hilera([...t], (k) => (k === i ? 'actual' : k === esp ? 'otro' : i >= 0 && Math.abs(k - i) <= (z[i] ?? 0) ? 'encontrado' : ''), (k) => k, (k) => (z[k] === undefined ? '' : String(z[k]))), frase }); };
  foto(`Entre las letras de «${x}» se ponen barras: ahora todos los palíndromos tienen un centro.`);
  for (let i = 0; i < t.length; i++) { const dentro = i < d, e = 2 * c - i, sabe = dentro ? Math.min(d - i, r[e]) : 0; r[i] = sabe; while (i - r[i] > 0 && i + r[i] + 1 < t.length && t[i - r[i] - 1] === t[i + r[i] + 1]) r[i]++; foto(dentro ? `Centro ${i}. Su espejo, el ${e}, vale ${r[e]}. ${sabe ? `Se empieza en ${sabe}` : 'No ayuda'}${r[i] > sabe ? ` y crece hasta ${r[i]}` : sabe ? ' y no crece más' : ''}.` : `Centro ${i}: fuera de lo conocido. ${r[i] ? `Crece hasta ${r[i]}.` : 'No crece.'}`, i, dentro ? e : -1); if (i + r[i] > d) { c = i; d = i + r[i]; } }
  const m = r.indexOf(Math.max(...r)), mejor = x.slice((m - r[m]) / 2, (m + r[m]) / 2); foto(`El mayor vale ${r[m]}, y esa es su longitud en el texto: «${mejor}».`, m); return { r, mejor, laminas: l };
}
/* 53.5 */
export function prefijos(t: string): { h: number[]; tramo: (i: number, j: number) => number; laminas: Lamina[] } {
  const h = [0]; for (const c of t) h.push(h.at(-1)! * 10 + Number(c)); const tramo = (i: number, j: number) => h[j] - h[i] * 10 ** (j - i), l: Lamina[] = [], pinta = (e: (k: number) => Estado, n: number, eh: (k: number) => string = () => '') => hilera([...t], e) + fila('huella de lo leído', h.slice(0, n), eh);
  l.push({ html: pinta(() => '', 1), frase: 'Con cifras y base 10. La huella de «nada» es 0.' }); for (let i = 1; i < h.length; i++) l.push({ html: pinta((k) => (k === i - 1 ? 'actual' : k < i ? 'celeste' : ''), i + 1, (k) => (k === i ? 'actual' : '')), frase: `${h[i - 1]} × 10 + ${t[i - 1]} = ${h[i]}.` });
  for (const [i, j] of [[2, 5], [1, 4]]) l.push({ html: operacion(`${h[j]} − ${h[i]} × ${10 ** (j - i)} = ${tramo(i, j)}`) + pinta((k) => (k >= i && k < j ? 'encontrado' : ''), h.length, (k) => (k === i || k === j ? 'actual' : '')), frase: `Las posiciones ${i} a ${j - 1}: la huella hasta la ${j - 1}, quitando lo de antes. ${tramo(i, j)}, sin leer ninguna cifra.` }); return { h, tramo, laminas: l };
}
export const sufijosDibujos: Record<string, Dibujo> = {
  'suf-ordenar': { nombre: 'Todos los sufijos, en orden', etiqueta: 'Buscar', opciones: ['ana', 'nan', 'bar'], hace: (o) => sufijos('banana', o).laminas },
  'suf-lcp': { nombre: 'Lo que comparten dos vecinos', hace: () => lcp('banana').laminas },
  'suf-arbol': { nombre: 'Un árbol con todos los sufijos', etiqueta: 'Ver', opciones: ['Trie de sufijos', 'Árbol de sufijos'], hace: (o) => (o === 'Trie de sufijos' ? trie('banana').laminas : comprimido()) },
  'suf-manacher': { nombre: 'Aprovechar el espejo', etiqueta: 'Texto', opciones: ['banana', 'noon'], hace: (o) => manacher(o).laminas },
  'suf-huellas': { nombre: 'La huella de cualquier tramo', hace: () => prefijos('31415').laminas },
};
