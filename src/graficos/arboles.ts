// Gráficos de la ruta 5. Sección 24: árboles. Los recorridos salen de ejecutar el algoritmo.
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

export const operacion = (t: string) => `<p class="operacion">${t}</p>`;
export type Estado = '' | 'actual' | 'encontrado' | 'otro' | 'aviso' | 'celeste' | 'fuera' | 'rojo' | 'negro';
const FONDO: Record<Estado, string> = { '': '#1f1433', actual: LIMA, encontrado: '#00e676', otro: '#ff7cc4', aviso: AMARILLO, celeste: CELESTE, fuera: 'none', rojo: '#d61f45', negro: '#000' };
const claro = (e: Estado) => ['', 'fuera', 'rojo', 'negro'].includes(e);
/** Un nodo y sus hijos. En los binarios «h» tiene siempre dos huecos, y null es «no hay» */
export interface T { v: string | number; h?: (T | null)[]; id?: string | number }
export type B = number | string | null | [number | string, B, B];
/** Árbol binario escrito como [valor, izquierda, derecha] */
export const bin = (b: B): T | null => (b === null ? null : Array.isArray(b) ? { v: b[0], h: [bin(b[1]), bin(b[2])] } : { v: b, h: [null, null] });
const clave = (t: T) => t.id ?? t.v;
export interface Opciones { e?: (v: string | number) => Estado; marca?: (v: string | number) => string; arista?: (hijo: string | number) => string; alto?: number; paso?: number; ancho?: number; /** La marca va a la derecha del nodo, para que no la pise la rama */ lado?: boolean; /** Muchos nodos juntos: círculos pequeños */ denso?: boolean }
/** Dibuja un árbol: los binarios colocan cada nodo por su lugar en el recorrido inorden; los demás, encima del centro de sus hijos */
export function arbol(raiz: T | null, o: Opciones = {}): string {
  const p = new Map<T, { x: number; y: number }>(), ds: [T, T][] = []; let hueco = 0, hondo = 0;
  const pon = (t: T, d: number): number => {
    hondo = Math.max(hondo, d); let x: number; const hs = (t.h ?? []).filter((h) => h !== null);
    for (const h of hs) ds.push([t, h]);
    if (!o.denso && t.h?.length === 2 && (t.h[0] === null || t.h[1] === null || hs.every((h) => h.h?.length === 2))) { if (t.h[0]) pon(t.h[0], d + 1); x = hueco++; if (t.h[1]) pon(t.h[1], d + 1); }
    else if (hs.length) { const xs = hs.map((h) => pon(h, d + 1)); x = (xs[0] + xs.at(-1)!) / 2; } else x = hueco++;
    p.set(t, { x, y: d }); return x;
  };
  if (!raiz) return svg('0 0 430 70', '<text x="215" y="40" fill="#fff" font-size="14">(vacío)</text>', 'mapa');
  pon(raiz, 0);
  const n = Math.max(1, hueco - 1), largo = Math.max(...[...p.keys()].map((t) => String(t.v).length)), w = largo > 2 ? largo * 8.4 + 14 : 0, sep = Math.min(o.ancho ?? (w ? w + 12 : 58), (430 - Math.max(w, 44)) / n), alto = o.paso ?? 60, X = (t: T) => 215 + (p.get(t)!.x - (hueco - 1) / 2) * sep, Y = (t: T) => 26 + p.get(t)!.y * alto;
  const lineas = ds.map(([a, b]) => { const c = o.arista?.(clave(b)) ?? ''; return `<path d="M${X(a)} ${Y(a)}L${X(b)} ${Y(b)}" stroke="${c || VIOLETA}" stroke-width="${c ? 4 : 2.5}" fill="none"/>`; }).join('');
  const cuerpos = [...p.keys()].map((t) => {
    const e = o.e?.(clave(t)) ?? '', m = o.marca?.(clave(t)) ?? '', x = X(t), y = Y(t), f = e === 'fuera' ? '#120c1d' : FONDO[e], borde = e === 'fuera' ? '#6b5b8a' : e === 'negro' ? '#fff' : VIOLETA, r = o.denso ? 12.5 : Math.min(19, Math.max(15, sep * 0.62));
    const forma = w ? `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="30" rx="4" fill="${f}" stroke="${borde}" stroke-width="2.5"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${borde}" stroke-width="2.5"/>`;
    return `${forma}<text x="${x}" y="${y}" font-size="${w || o.denso ? 13 : 15}" fill="${e === 'fuera' ? '#8f80ad' : claro(e) ? '#fff' : '#0b0712'}">${t.v}</text>${m ? `<text x="${o.lado ? x + r + 8 : x}" y="${o.lado ? y + 9 : y + (w ? 25 : r + 10)}" font-size="${o.lado ? 14 : 12}" fill="${AMARILLO}">${m}</text>` : ''}`;
  }).join('');
  return svg(`0 0 430 ${o.alto ?? hondo * alto + 62}`, lineas + cuerpos, 'mapa');
}
/** Una fila de casillas con su nombre delante */
export const fila = (nombre: string, xs: (string | number)[], e: (i: number) => string = () => '') => `<p style="margin:10px 0 4px;font-family:var(--mono);color:${AMARILLO}">${nombre}</p><div class="celdas">${xs.length ? xs.map((x, i) => `<span data-e="${e(i)}">${x}</span>`).join('') : '<span data-e="vacia">·</span>'}</div>`;
export const recorre = (t: T | null | undefined, f: (t: T) => void) => { if (t) { f(t); t.h?.forEach((h) => recorre(h, f)); } };
const lista = (t: T | null) => { const r: (string | number)[] = []; recorre(t, (x) => r.push(x.v)); return r; };
export const altura = (t: T | null | undefined): number => (t ? 1 + Math.max(-1, ...(t.h ?? []).map(altura)) : -1);

const SIETE: B = [4, [2, 1, 3], [6, 5, 7]];

/* 24.1 */
const CARPETAS: T = { v: 'casa', h: [{ v: 'fotos', h: [{ v: 'playa' }, { v: 'gato' }] }, { v: 'notas' }, { v: 'musica', h: [{ v: 'rock' }] }] };
function partes(): Lamina[] {
  const de = (xs: string[], e: Estado) => (v: string | number): Estado => (xs.includes(String(v)) ? e : ''), f = (e: (v: string | number) => Estado, frase: string): Lamina => ({ html: arbol(CARPETAS, { e }), frase });
  return [f(() => '', 'Carpetas dentro de carpetas. Cada caja es un nodo y cada línea, una rama.'), f(de(['casa'], 'actual'), '«casa» es la raíz: la única que no está dentro de ninguna.'), f(de(['fotos', 'notas', 'musica'], 'celeste'), 'Estas tres son hijas de «casa». Entre sí, son hermanas.'), f((v) => (v === 'gato' ? 'actual' : v === 'fotos' ? 'aviso' : ''), '«fotos» es el nodo padre de «gato». Cada nodo tiene uno solo, menos la raíz, que no tiene.'), f(de(['playa', 'gato', 'notas', 'rock'], 'encontrado'), 'Las que no tienen hijas se llaman hojas.'), f(de(['fotos', 'playa', 'gato'], 'celeste'), '«fotos», con todo lo que cuelga de ella, también es un árbol. Es un subárbol.')];
}
/* 24.2 */
const MEDIDO: B = [8, [3, 1, [6, 4, null]], [10, null, 14]];
function medidas(o: string): Lamina[] {
  const t = bin(MEDIDO)!, prof = new Map<string | number, number>(), alt = new Map<string | number, number>(), pon = (x: T | null, d: number) => { if (x) { prof.set(x.v, d); alt.set(x.v, altura(x)); x.h!.forEach((h) => pon(h, d + 1)); } }; pon(t, 0);
  const max = altura(t), l: Lamina[] = [];
  if (o === 'Profundidad') for (let d = 0; d <= max; d++) l.push({ html: arbol(t, { e: (v) => (prof.get(v) === d ? 'actual' : prof.get(v)! < d ? 'encontrado' : ''), marca: (v) => (prof.get(v)! <= d ? String(prof.get(v)) : '') }), frase: d ? `A ${d} ${d === 1 ? 'rama' : 'ramas'} de la raíz: profundidad ${d}.` : 'La raíz tiene profundidad 0. Se cuenta desde arriba.' });
  else for (let d = 0; d <= max; d++) l.push({ html: arbol(t, { e: (v) => (alt.get(v) === d ? 'actual' : alt.get(v)! < d ? 'encontrado' : ''), marca: (v) => (alt.get(v)! <= d ? String(alt.get(v)) : '') }), frase: d === 0 ? 'Las hojas tienen altura 0. Se cuenta desde abajo.' : d === max ? `La raíz tiene altura ${d}: es la altura del árbol.` : `Altura ${d}: una más que la de su hijo más alto.` });
  return l;
}
/* 24.3 */
function formas(o: string): Lamina[] {
  const f = (b: B, frase: string, e?: (v: string | number) => Estado): Lamina => ({ html: arbol(bin(b), { e }), frase });
  const hojas = (vs: number[]) => (v: string | number): Estado => (vs.includes(Number(v)) ? 'encontrado' : '');
  if (o === 'Perfecto') return [f([4, [2, 1, 3], [6, 5, 7]], 'Todos los niveles están llenos: 1, 2, 4… Con altura 2 caben 7 nodos.'), f([4, [2, 1, 3], [6, 5, 7]], 'Las hojas son 4, una más que todos los de arriba juntos.', hojas([1, 3, 5, 7]))];
  if (o === 'Completo') return [f([1, [2, [4, 8, 9], 5], [3, 6, 7]], 'Todos los niveles llenos menos el último, que se llena de izquierda a derecha.', (v) => (v === 8 || v === 9 ? 'actual' : '')), f([1, [2, [4, 8, 9], [5, 10, null]], [3, 6, 7]], 'El siguiente solo puede ir en un sitio: a la izquierda del 5.', (v) => (v === 10 ? 'actual' : ''))];
  if (o === 'Lleno') return [f([1, [2, 4, [5, 6, 7]], 3], 'Cada nodo tiene cero hijos o dos. Nunca uno.'), f([1, [2, 4, [5, 6, 7]], 3], 'Las hojas son siempre una más que los nodos con hijos: aquí, 4 y 3.', hojas([4, 6, 7, 3]))];
  return [f([1, null, [2, null, [3, null, [4, null, 5]]]], 'Cada nodo tiene un solo hijo. Es una lista enlazada disfrazada de árbol.', () => 'otro'), f([1, null, [2, null, [3, null, [4, null, 5]]]], 'Con 5 nodos ya tiene altura 4. Para llegar al 5 hay que pasar por todos.', (v) => (v === 5 ? 'actual' : 'otro'))];
}
/* 24.4 a 24.7 */
export function recorrido(cual: 'pre' | 'in' | 'post' | 'niveles', b: B = SIETE): { laminas: Lamina[]; sale: (string | number)[] } {
  const t = bin(b)!, sale: (string | number)[] = [], l: Lamina[] = [], abiertos: (string | number)[] = [];
  const foto = (frase: string, v: string | number = '', cola?: (string | number)[]) => l.push({ html: arbol(t, { e: (x) => (x === v ? 'actual' : sale.includes(x) ? 'encontrado' : abiertos.includes(x) ? 'aviso' : ''), marca: (x) => (sale.includes(x) ? `${sale.indexOf(x) + 1}.º` : '') }) + (cola ? fila('cola', cola) : '') + fila('sale', sale, (i) => (i === sale.length - 1 && v !== '' ? 'actual' : 'encontrado')), frase });
  if (cual === 'niveles') {
    const cola: T[] = [t]; foto('La raíz entra en la cola.', '', [t.v]);
    while (cola.length) { const x = cola.shift()!; sale.push(x.v); const hs = x.h!.filter((h) => h !== null); cola.push(...hs); foto(hs.length ? `Sale el ${x.v} y entran sus hijos: ${hs.map((h) => h.v).join(' y ')}.` : `Sale el ${x.v}, que no tiene hijos.`, x.v, cola.map((c) => c.v)); }
  } else {
    const di: Record<string, string> = { pre: 'primero él, después sus hijos', in: 'ya no queda nada a su izquierda', post: 'sus hijos ya salieron' };
    foto({ pre: 'Primero el nodo, después la izquierda y después la derecha.', in: 'Primero la izquierda, después el nodo y después la derecha.', post: 'Primero la izquierda, después la derecha y, al final, el nodo.' }[cual]);
    const ve = (x: T | null) => { if (!x) return; const visita = () => { sale.push(x.v); abiertos.splice(abiertos.indexOf(x.v), 1); foto(`Sale el ${x.v}: ${cual !== 'in' && !x.h![0] && !x.h![1] ? 'no tiene hijos' : di[cual]}.`, x.v); }; abiertos.push(x.v); if (cual === 'pre') visita(); ve(x.h![0]); if (cual === 'in') visita(); ve(x.h![1]); if (cual === 'post') visita(); }; ve(t);
  }
  foto(`El orden completo: ${sale.join(', ')}.`); return { laminas: l, sale };
}
/* 24.8 */
function enArreglo(): Lamina[] {
  const t = bin(['a', ['b', 'd', null], ['c', 'e', 'f']])!, arr = ['a', 'b', 'c', 'd', '·', 'e', 'f'], e = (vs: Record<string, string>) => (x: string | number) => (vs[x] ?? '') as Estado;
  const f = (vs: Record<string, string>, frase: string): Lamina => ({ html: arbol(t, { e: e(vs) }) + `<div class="memoria">${arr.map((v, i) => `<p><small>${i}</small><b data-e="${v === '·' ? '' : (vs[v] === 'aviso' ? 'encontrado' : vs[v] ?? '')}">${v}</b><span></span></p>`).join('')}</div>`, frase });
  return [f({}, 'El mismo árbol dos veces: con ramas y en un arreglo, nivel por nivel.'), f({ a: 'actual' }, 'La raíz va en la posición 0.'), f({ b: 'actual', d: 'aviso' }, 'b está en la 1. Sus hijos van en 2 × 1 + 1 = 3 y 2 × 1 + 2 = 4. En la 4 no hay nadie: se deja el hueco.'), f({ c: 'actual', e: 'aviso', f: 'aviso' }, 'c está en la 2. Sus hijos: la 5 y la 6.'), f({ f: 'actual', c: 'aviso' }, 'Y hacia arriba: f está en la 6, y su padre, en (6 − 1) ÷ 2 = 2, sin decimales.')];
}
/* 24.9 */
export function expresion(): { laminas: Lamina[]; sale: number } {
  const n = (v: string, id: string, a: T | null = null, b: T | null = null): T => ({ v, id, h: [a, b] }), t = n('×', 'r', n('+', 's', n('2', 'x'), n('3', 'y')), n('−', 'm', n('9', 'z'), n('5', 'w')));
  const hecho = new Map<string | number, number>(), l: Lamina[] = [], foto = (frase: string, id = '') => l.push({ html: arbol(t, { e: (v) => (v === id ? 'actual' : hecho.has(v) ? 'encontrado' : ''), marca: (v) => (hecho.has(v) && 'rsm'.includes(String(v)) ? `= ${hecho.get(v)}` : '') }), frase });
  foto('(2 + 3) × (9 − 5) como árbol. Los números son hojas; las operaciones, nodos con dos hijos.');
  const ve = (x: T): number => { const [a, b] = x.h!; if (!a || !b) { hecho.set(x.id!, Number(x.v)); return Number(x.v); } const p = ve(a), q = ve(b), r = x.v === '+' ? p + q : x.v === '−' ? p - q : p * q; hecho.set(x.id!, r); foto(`${p} ${x.v} ${q} = ${r}. Se puede calcular porque sus dos hijos ya tienen valor.`, String(x.id)); return r; };
  const sale = ve(t); foto(`El resultado sube hasta la raíz: ${sale}. Es un recorrido postorden.`); return { laminas: l, sale };
}
export { lista };
export const arboles: Record<string, Dibujo> = {
  'arbol-partes': { nombre: 'Las partes de un árbol', hace: partes },
  'arbol-medidas': { nombre: 'Profundidad y altura', etiqueta: 'Medir', opciones: ['Profundidad', 'Altura'], hace: medidas },
  'arbol-formas': { nombre: 'Formas de un árbol binario', etiqueta: 'Forma', opciones: ['Perfecto', 'Completo', 'Lleno', 'Degenerado'], hace: formas },
  preorden: { nombre: 'Recorrido preorden', hace: () => recorrido('pre').laminas },
  inorden: { nombre: 'Recorrido inorden', hace: () => recorrido('in').laminas },
  postorden: { nombre: 'Recorrido postorden', hace: () => recorrido('post').laminas },
  'por-niveles': { nombre: 'Recorrido por niveles', hace: () => recorrido('niveles').laminas },
  'arbol-arreglo': { nombre: 'Un árbol dentro de un arreglo', hace: enArreglo },
  expresion: { nombre: 'Calcular con un árbol', hace: () => expresion().laminas },
};
/** Una fila de casillas en SVG, con los mismos colores que los nodos. «pie» va debajo de cada una */
export function hilera(xs: (string | number)[], e: (i: number) => Estado = () => '', cab: (i: number) => string | number = (i) => i, pie: (i: number) => string = () => ''): string {
  const w = Math.min(xs.some((x) => String(x).length > 4) ? 72 : 48, 424 / Math.max(xs.length, 1)), x0 = 215 - (w * xs.length) / 2, hay = xs.some((_, i) => pie(i));
  return svg(`0 0 430 ${hay ? 76 : 60}`, xs.map((v, i) => { const k = e(i), x = x0 + i * w; return `<text x="${x + w / 2}" y="9" font-size="12" fill="${CELESTE}">${cab(i)}</text><rect x="${x + 1.5}" y="19" width="${w - 3}" height="36" fill="${k === 'fuera' ? '#120c1d' : FONDO[k]}" stroke="${k === 'fuera' ? '#6b5b8a' : VIOLETA}" stroke-width="2"/><text x="${x + w / 2}" y="37.5" font-size="${w < 28 || String(v).length > 4 ? 12 : 15}" fill="${k === 'fuera' ? '#8f80ad' : claro(k) ? '#fff' : '#0b0712'}">${v}</text>${pie(i) ? `<text x="${x + w / 2}" y="67" font-size="12" fill="${AMARILLO}">${pie(i)}</text>` : ''}`; }).join(''), 'mapa');
}
