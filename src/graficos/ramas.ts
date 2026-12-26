// Gráficos de la sección 62: patrones con árboles. Cada lámina sale de ejecutar el algoritmo.
import { arbol, bin, fila, operacion, recorre, type B, type Estado, type T } from './arboles.ts';
import { AMARILLO, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rotulo } from './red.ts';

type V = string | number;
/** Cada nodo con su número de preorden por clave: los valores se pueden repetir */
const claves = (b: B): T => { const t = bin(b)!; let k = 0; recorre(t, (x) => { x.id = k++; }); return t; };
const ramas = (n: number) => `${n} ${n === 1 ? 'rama' : 'ramas'}`;

/* 62.1 */
export function diametro(b: B): { mejor: number; laminas: Lamina[] } {
  const t = claves(b), sube = new Map<V, number>(), l: Lamina[] = []; let mejor = 0, camino: V[] = [];
  const foto = (e: (v: V) => Estado, frase: string) => l.push({ html: arbol(t, { e, marca: (v) => (sube.has(v) ? String(sube.get(v)) : ''), arista: (v) => (camino.includes(v) ? AMARILLO : '') }) + operacion(`mejor ${mejor}`), frase });
  foto(() => '', '¿Cuál es el camino más largo entre dos nodos, contado en ramas? Se calcula de abajo arriba.');
  const f = (n: T | null): { d: number; r: V[] } => {
    if (!n) return { d: -1, r: [] }; const [i, j] = n.h!.map((h) => f(h)), a = i.d + 1, c = j.d + 1, sup = a + c > mejor; if (sup) { mejor = a + c; camino = [...i.r, ...j.r]; }
    sube.set(n.id!, Math.max(a, c)); foto((v) => (v === n.id ? 'actual' : sube.has(v) ? 'celeste' : ''), a + c === 0 ? `El ${n.v} es una hoja: hasta abajo hay 0 ramas.` : `En el ${n.v}: ${a} por la izquierda y ${c} por la derecha. Girando aquí, ${ramas(a + c)}.${sup ? ' Es el mejor.' : ''} Hacia arriba dice ${Math.max(a, c)}.`);
    return { d: Math.max(a, c), r: [n.id!, ...(a >= c ? i.r : j.r)] };
  }; f(t); foto((v) => { const xs = new Set<V>(camino); recorre(t, (x) => { if (x.h!.some((h) => h && xs.has(h.id!))) xs.add(x.id!); }); return xs.has(v) ? 'encontrado' : ''; }, `El más largo tiene ${ramas(mejor)}, y no pasa por la raíz.`); return { mejor, laminas: l };
}
/* 62.2 */
export function sumas(b: B, k: number): { cuantos: number; laminas: Lamina[] } {
  const t = claves(b), pila: { id: V; v: number; s: number }[] = [{ id: -1, v: 0, s: 0 }], l: Lamina[] = []; let cuantos = 0;
  const foto = (frase: string, verdes: V[] = []) => l.push({ html: arbol(t, { e: (v) => (verdes.includes(v) ? 'encontrado' : v === pila.at(-1)!.id ? 'actual' : pila.some((p) => p.id === v) ? 'celeste' : '') }) + fila('sumas de esta rama', pila.map((p) => p.s), (i) => (i === pila.length - 1 ? 'actual' : '')) + operacion(`caminos ${cuantos}`), frase });
  foto(`¿Cuántos caminos hacia abajo suman ${k}? La primera suma es 0: aún no se ha bajado.`);
  const f = (n: T | null) => { if (!n) return; const s = pila.at(-1)!.s + Number(n.v), van = pila.map((p, i) => (p.s === s - k ? i : -1)).filter((i) => i >= 0); pila.push({ id: n.id!, v: Number(n.v), s }); cuantos += van.length; foto(van.length ? `Hasta el ${n.v}, la suma es ${s}. ¿Hay antes un ${s - k}? Sí: lo que va después de él suma ${k}.` : `Hasta el ${n.v}, la suma es ${s}. ¿Hay antes un ${s - k}? No.`, van.length ? pila.slice(van[0] + 1).map((p) => p.id) : []); n.h!.forEach(f); pila.pop(); };
  f(t); l.push({ html: arbol(t) + operacion(`caminos ${cuantos}`), frase: `En total, ${cuantos}. Al volver hacia arriba, la suma de cada nodo se borra: no sirve para otra rama.` }); return { cuantos, laminas: l };
}
/* 62.3 */
export function comun(b: B, x: number, y: number): { es: V; laminas: Lamina[] } {
  const t = bin(b)!, dice = new Map<V, string>(), l: Lamina[] = []; const foto = (ahora: V, frase: string, fin = false) => l.push({ html: arbol(t, { e: (v) => (v === ahora ? (fin ? 'encontrado' : 'actual') : v === x || v === y ? 'aviso' : dice.has(v) ? 'fuera' : ''), marca: (v) => (dice.get(v) ?? '') }), frase });
  foto('', `¿Cuál es el nodo más bajo que tiene debajo al ${x} y al ${y}? Cada nodo contesta qué ha encontrado.`);
  const f = (n: T | null): V | null => { if (!n) return null; if (n.v === x || n.v === y) { dice.set(n.v, String(n.v)); foto(n.v, `Es el ${n.v}, uno de los dos. Contesta «${n.v}» y no mira más abajo.`); return n.v; } const [i, d] = n.h!.map(f), r = i !== null && d !== null ? n.v : i ?? d; dice.set(n.v, r === null ? 'no' : String(r)); foto(n.v, i !== null && d !== null ? `El ${n.v} recibe «${i}» por un lado y «${d}» por el otro: es él.` : r === null ? `El ${n.v} no ha encontrado nada.` : `Al ${n.v} solo le llega «${r}» por un lado. Lo pasa hacia arriba.`, i !== null && d !== null); return r; };
  const es = f(t)!; foto(es, `El ancestro común más bajo es el ${es}.`, true); return { es, laminas: l };
}
/* 62.4 */
export function texto(b: B): { sale: string; laminas: Lamina[] } {
  const t = claves(b), s: V[] = [], hechos: V[] = [], l: Lamina[] = [], foto = (v: V, frase: string) => l.push({ html: arbol(t, { e: (x) => (x === v ? 'actual' : hechos.includes(x) ? 'encontrado' : '') }) + fila('texto', s, (i) => (i === s.length - 1 && v !== '' ? 'actual' : '')), frase });
  foto('', 'Se escribe en preorden: primero el nodo, después su izquierda y después su derecha.');
  const f = (n: T | null, p: T | null, lado: string) => { if (!n) { s.push('-'); foto(p!.id!, `El ${p!.v} no tiene hijo ${lado}: se escribe un guion.`); return; } s.push(n.v); foto(n.id!, `Se escribe el ${n.v}.`); f(n.h![0], n, 'izquierdo'); f(n.h![1], n, 'derecho'); hechos.push(n.id!); };
  f(t, null, ''); foto('', `${s.filter((x) => x !== '-').length} nodos y ${s.filter((x) => x === '-').length} guiones. Con esto se puede rehacer el árbol, y solo ese.`); return { sale: s.join(' '), laminas: l };
}
/* 62.5 */
export function construye(pre: number[], ino: number[]): { raiz: T | null; laminas: Lamina[] } {
  let raiz: T | null = null, k = 0; const l: Lamina[] = [], foto = (d: number, h: number, c: number, frase: string) => l.push({ html: rotulo('preorden') + fila('', pre, (i) => (i === k - 1 ? 'actual' : i < k ? 'fuera' : '')).replace(/<p.*?<\/p>/, '') + rotulo('inorden') + fila('', ino, (i) => (i === c ? 'actual' : i >= d && i < c ? 'celeste' : i > c && i < h ? 'aviso' : 'fuera')).replace(/<p.*?<\/p>/, '') + (raiz ? arbol(raiz, { e: (v) => (v === pre[k - 1] ? 'actual' : '') }) : ''), frase });
  l.push({ html: rotulo('preorden') + fila('', pre).replace(/<p.*?<\/p>/, '') + rotulo('inorden') + fila('', ino).replace(/<p.*?<\/p>/, ''), frase: 'El preorden dice quién es la raíz. El inorden, quién va a cada lado.' });
  const f = (d: number, h: number, pon: (t: T) => void) => { if (d === h) return; const v = pre[k++], c = ino.indexOf(v), t: T = { v, h: [null, null] }; pon(t); const i = ino.slice(d, c), j = ino.slice(c + 1, h); foto(d, h, c, `La raíz de este trozo es el ${v}. ${i.length || j.length ? `A su izquierda, ${i.length ? lista(i) : 'nada'}; a su derecha, ${j.length ? lista(j) : 'nada'}.` : 'No le queda nada a los lados: es una hoja.'}`); f(d, c, (x) => { t.h![0] = x; }); f(c + 1, h, (x) => { t.h![1] = x; }); };
  f(0, ino.length, (t) => { raiz = t; }); return { raiz, laminas: l };
}
/* 62.6 */
export function lado(b: B): { sale: V[]; laminas: Lamina[] } {
  const t = claves(b), sale: V[] = [], vistos: V[] = [], l: Lamina[] = [{ html: arbol(t), frase: 'Miras el árbol desde la derecha. ¿Qué nodos ves?' }]; let nivel: T[] = [t], n = 0;
  while (nivel.length) { const u = nivel.at(-1)!; sale.push(u.v); vistos.push(u.id!); const ids = nivel.map((x) => x.id); l.push({ html: arbol(t, { e: (v) => (v === u.id ? 'actual' : ids.includes(v) ? 'celeste' : vistos.includes(v) ? 'encontrado' : '') }) + fila('nivel', nivel.map((x) => x.v), (i) => (i === nivel.length - 1 ? 'actual' : 'celeste')) + fila('se ven', sale, () => 'encontrado'), frase: nivel.length === 1 ? `Nivel ${n}: solo está el ${u.v}. Se ve.` : `Nivel ${n}: ${lista(nivel.map((x) => x.v))}. El ${u.v}, el último, tapa a los demás.` }); nivel = nivel.flatMap((x) => x.h!.filter((h) => h !== null)); n++; }
  return { sale, laminas: l };
}
/* Reto */
export function camaras(b: B): { n: number; laminas: Lamina[] } {
  const t = claves(b), est = new Map<V, number>(), l: Lamina[] = []; let n = 0; const foto = (v: V, frase: string) => l.push({ html: arbol(t, { e: (x) => (est.get(x) === 2 ? 'aviso' : est.get(x) === 1 ? 'encontrado' : est.get(x) === 0 ? 'otro' : ''), marca: (x) => (x === v ? 'aquí' : '') }) + operacion(`cámaras ${n}`), frase }); foto(-1, 'Una cámara vigila su nodo, el de arriba y los de abajo. Se decide de abajo arriba.');
  const f = (x: T | null): number => { if (!x) return 1; const h = x.h!.map(f), r = h.includes(0) ? 2 : h.includes(2) ? 1 : 0; if (r === 2) n++; est.set(x.id!, r); foto(x.id!, r === 2 ? 'Tiene un hijo sin vigilar: aquí hace falta una cámara.' : r === 1 ? 'Un hijo tiene cámara: ya está vigilado.' : x.h!.some((q) => q) ? 'Sus hijos están vigilados, pero nadie lo vigila a él. Que lo haga el de arriba.' : 'Es una hoja y nadie la vigila. Mejor que lo haga el de arriba: ahí la cámara llega a más nodos.'); return r; };
  if (f(t) === 0) { n++; est.set(t.id!, 2); foto(t.id!, 'La raíz se quedó sin vigilar y no tiene a nadie encima: cámara.'); } l.at(-1)!.frase += ` En total, ${n}.`; return { n, laminas: l };
}
const COMUN: B = [3, [5, 6, [2, 7, 4]], [1, 0, 8]];
export const ramasDibujos: Record<string, Dibujo> = {
  'ram-diametro': { nombre: 'El camino más largo', hace: () => diametro([1, [2, [4, 6, null], [5, null, 7]], null]).laminas },
  'ram-sumas': { nombre: 'Caminos que suman 8', hace: () => sumas([10, [5, [3, 3, -2], [2, null, 1]], [-3, null, 11]], 8).laminas },
  'ram-comun': { nombre: 'El ancestro común', etiqueta: 'Buscar', opciones: ['7 y 6', '5 y 4', '7 y 8'], hace: (o) => { const [a, b] = o.split(' y ').map(Number); return comun(COMUN, a, b).laminas; } },
  'ram-texto': { nombre: 'De árbol a texto', hace: () => texto([1, 2, [3, 4, 5]]).laminas },
  'ram-construye': { nombre: 'Rehacer el árbol', hace: () => construye([3, 9, 1, 2, 7], [1, 9, 2, 3, 7]).laminas },
  'ram-lado': { nombre: 'Ver el árbol de lado', hace: () => lado([1, [2, null, [5, 6, null]], 3]).laminas },
  'ram-camaras': { nombre: 'Vigilar un árbol', hace: () => camaras([1, [2, 4, 5], [3, null, [6, 7, null]]]).laminas },
};
