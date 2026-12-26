// Gráficos de la sección 61: patrones con listas enlazadas. Cada lámina sale de ejecutar el algoritmo.
import { hilera, operacion } from './arboles.ts';
import type { Lamina } from './base.ts';
import { nodos, type N } from './enlazadas.ts';
import type { Dibujo } from './lineales.ts';
import { rotulo } from './red.ts';

type F = [number, number, ('nueva' | 'fuera' | '')?];
type E = N['e'];
const flechas = (sig: number[], nuevas: number[] = []): F[] => sig.flatMap((b, a): F[] => (b < 0 ? [] : [[a, b, nuevas.includes(a) ? 'nueva' : '']]));
const juntos = (...m: [string, boolean][]) => m.filter(([, si]) => si).map(([t]) => t).join(' y ');

/* 61.1 */
const cuadrados = (n: number) => [...String(n)].reduce((s, c) => s + Number(c) ** 2, 0);
export function feliz(n: number): { si: boolean; laminas: Lamina[] } {
  const vs = [n]; while (!vs.includes(cuadrados(vs.at(-1)!))) vs.push(cuadrados(vs.at(-1)!));
  const pos = (v: number) => vs.indexOf(v), sig = vs.map((v) => pos(cuadrados(v))), anillo = sig.at(-1) === 0, mitad = Math.ceil(vs.length / 2);
  const donde = (i: number) => (anillo ? { x: 40 + (i < mitad ? i : vs.length - 1 - i) * 90, y: i < mitad ? 34 : 130 } : { x: 35 + i * 78 });
  let a = n, b = n; const foto = (frase: string, e: E = 'actual'): Lamina => ({ html: nodos(vs.map((v, i) => ({ v, ...donde(i), e: v === a ? e : '', marca: juntos(['lento', v === a], ['rápido', v === b]) })), flechas(sig), anillo ? 176 : 130), frase });
  const l = [foto(`El ${n} lleva al ${cuadrados(n)}, porque ${[...String(n)].map((c) => `${c}²`).join(' + ')} = ${cuadrados(n)}. Cada número señala a otro: es una lista enlazada.`)];
  do { a = cuadrados(a); b = cuadrados(cuadrados(b)); l.push(foto(a === b ? `Se encuentran en el ${a}. ${a === 1 ? 'Es el 1: ha llegado.' : 'No es el 1: da vueltas para siempre.'}` : `El lento va al ${a}. El rápido, al ${b}.`, a === b ? 'encontrado' : 'actual')); } while (a !== b);
  return { si: a === 1, laminas: l };
}
/* 61.2 */
export function entrada(cola: number, anillo: number): { en: number; laminas: Lamina[] } {
  const n = cola + anillo, sig = Array.from({ length: n }, (_, i) => (i + 1 < n ? i + 1 : cola)), R = 58, cx = 35 + cola * 62 + R;
  const donde = (i: number) => (i < cola ? { x: 35 + i * 62, y: 82 } : { x: cx - R * 1.15 * Math.cos(((i - cola) * 2 * Math.PI) / anillo), y: 82 - R * Math.sin(((i - cola) * 2 * Math.PI) / anillo) });
  const l: Lamina[] = [], foto = (m: [string, number][], frase: string, e: E = 'actual') => l.push({ html: nodos(sig.map((_, i) => ({ v: i + 1, ...donde(i), e: m.some(([, k]) => k === i) ? e : '', marca: juntos(...m.map(([t, k]): [string, boolean] => [t, k === i])) })), flechas(sig), 184), frase });
  let a = 0, b = 0; foto([['lento', a], ['rápido', b]], `Hay ${cola} nodos antes del ciclo y ${anillo} dentro. ¿Dónde empieza?`);
  do { a = sig[a]; b = sig[sig[b]]; foto([['lento', a], ['rápido', b]], a === b ? `Se encuentran en el ${a + 1}. Hay ciclo, pero ese no es el principio.` : `El lento, al ${a + 1}. El rápido, al ${b + 1}.`); } while (a !== b);
  let o = 0; foto([['otro', o], ['lento', a]], 'Uno vuelve al inicio. Ahora los dos van de uno en uno.');
  while (o !== a) { o = sig[o]; a = sig[a]; foto([['otro', o], ['lento', a]], o === a ? `Se encuentran en el ${o + 1}: ahí empieza el ciclo.` : `Un paso cada uno: al ${o + 1} y al ${a + 1}.`, o === a ? 'encontrado' : 'actual'); }
  return { en: o + 1, laminas: l };
}
/* 61.3 */
export function palindromo(xs: number[]): { si: boolean; laminas: Lamina[] } {
  const n = xs.length, sig = xs.map((_, i) => (i + 1 < n ? i + 1 : -1)), l: Lamina[] = [], foto = (e: (i: number) => E, marca: (i: number) => string, frase: string, nuevas: number[] = []) => l.push({ html: nodos(xs.map((v, i) => ({ v, e: e(i), marca: marca(i) })), flechas(sig, nuevas)), frase });
  let a = 0, b = 0; foto((i) => (i ? '' : 'actual'), (i) => (i ? '' : 'lento y rápido'), '¿Se lee igual del revés? Solo hay flechas hacia delante.');
  while (b >= 0 && sig[b] >= 0) { a = sig[a]; b = sig[sig[b]]; foto((i) => (i === a ? 'actual' : ''), (i) => juntos(['lento', i === a], ['rápido', i === b]), `El lento, al número ${a + 1}.${b < 0 || sig[b] < 0 ? ' El rápido ya no puede saltar: este es el medio.' : ''}`); }
  const m = a; let p = -1; for (let k = a; k >= 0;) { const s = sig[k]; sig[k] = p; p = k; k = s; }
  foto((i) => (i >= m ? 'encontrado' : ''), (i) => (i === p ? 'previo' : i ? '' : 'inicio'), 'Se invierte la segunda mitad. Ahora se puede entrar por las dos puntas.', sig.map((_, i) => i).filter((i) => i > m));
  let i0 = 0; for (; p >= 0; p = sig[p], i0 = sig[i0]) { const ok = xs[p] === xs[i0]; foto((i) => (i === p || i === i0 ? (ok ? 'encontrado' : 'fuera') : ''), (i) => juntos(['inicio', i === i0], ['previo', i === p]), i0 === p ? `Los dos en el ${xs[p]}: el del medio siempre coincide.` : ok ? `${xs[i0]} y ${xs[p]}: iguales.` : `${xs[i0]} y ${xs[p]}: distintos. No lo es.`); if (!ok) return { si: false, laminas: l }; }
  l.at(-1)!.frase += ' Sí se lee igual.'; return { si: true, laminas: l };
}
/* 61.4 */
export function tramos(n: number, k: number): { orden: number[]; laminas: Lamina[] } {
  const sig = Array.from({ length: n + 1 }, (_, i) => (i < n ? i + 1 : -1)), l: Lamina[] = []; let antes = 0;
  const foto = (hechos: number[], ahora: number[], frase: string, nuevas: number[] = []) => l.push({ html: nodos(sig.map((_, i) => ({ v: i || '·', x: i < 4 ? 71 + i * 80 : 31 + (i - 4) * 80, y: i < 4 ? 46 : 146, e: ahora.includes(i) ? 'actual' : hechos.includes(i) ? 'encontrado' : '', marca: i === antes ? 'antes' : '' })), flechas(sig, nuevas), 192) + rotulo('leída por las flechas') + operacion(lee().join(' ')), frase });
  const lee = () => { const r: number[] = []; for (let i = sig[0]; i >= 0; i = sig[i]) r.push(i); return r; }, hechos: number[] = [];
  foto([], [], `De ${k} en ${k}. El punto es un centinela: siempre hay alguien antes del tramo.`);
  for (;;) {
    const t: number[] = []; for (let i = sig[antes]; i >= 0 && t.length < k; i = sig[i]) t.push(i);
    if (t.length < k) { foto(hechos, [], t.length ? `Solo ${t.length === 1 ? 'queda 1' : `quedan ${t.length}`}: no llega${t.length === 1 ? '' : 'n'} a ${k}. Se deja${t.length === 1 ? '' : 'n'} igual.` : 'No queda ninguno. Terminado.'); break; }
    foto(hechos, t, `Quedan al menos ${k}: ${t.join(', ')}. Se puede girar.`); const resto = sig[t.at(-1)!]; t.forEach((x, i) => { sig[x] = i ? t[i - 1] : resto; }); sig[antes] = t.at(-1)!; hechos.push(...t); foto(hechos, [], `Girado. El de antes señala al ${t.at(-1)}, y el ${t[0]}, al resto. En amarillo, las flechas cambiadas.`, [antes, ...t]); antes = t[0];
  }
  return { orden: lee(), laminas: l };
}
/* 61.5 */
export function mezcla(a: number[], b: number[]): { sale: number[]; laminas: Lamina[] } {
  const v = [...a, ...b], n = a.length, sig = v.map((_, i) => (i === n - 1 || i === v.length - 1 ? -1 : i + 1)), hechos: number[] = [], l: Lamina[] = []; let x = 0, y = n;
  const foto = (frase: string, nuevas: number[] = []) => l.push({ html: nodos(v.map((t, i) => ({ v: t, x: 60 + (i < n ? i : i - n) * 105 + (i < n ? 0 : 40), y: i < n ? 34 : 128, e: hechos.includes(i) ? 'encontrado' : i === x || i === y ? 'actual' : '', marca: i === x ? 'a' : i === y ? 'b' : i === hechos.at(-1) ? 'último' : '' })), flechas(sig, nuevas), 176) + rotulo('enganchados') + operacion(hechos.map((i) => v[i]).join(' ') || '—'), frase });
  foto('Dos listas en orden. ¿Cuál va primero? Solo pueden ser las cabezas.');
  while (x >= 0 && y >= 0) { const deA = v[x] <= v[y], g = deA ? x : y, o = v[deA ? y : x], u = hechos.at(-1); if (deA) x = sig[x]; else y = sig[y]; if (u !== undefined) sig[u] = g; hechos.push(g); foto(`${v[g]} es menor que ${o}. ${u === undefined ? 'Será el primero.' : `El ${v[u]} pasa a señalarlo.`}`, u === undefined ? [] : [u]); }
  const r = x >= 0 ? x : y, u = hechos.at(-1)!; sig[u] = r; for (let i = r; i >= 0; i = sig[i]) hechos.push(i); x = y = -1; foto(`Una se ha acabado. El ${v[u]} señala al ${v[r]}, y lo que quede va detrás, entero.`, [u]); return { sale: hechos.map((i) => v[i]), laminas: l };
}
/* 61.6 */
export function copia(xs: number[], atajo: number[]): Lamina[] {
  const n = xs.length, mitad = (y: number, con: number, e: E): N[] => xs.map((v, i) => ({ v: i < con ? v : '', x: 50 + i * 130, y, e: i < con ? e : '' }));
  const foto = (hechos: number, sig: number, at: number, frase: string, a = -1): Lamina => {
    const ns = [...mitad(48, n, ''), ...mitad(160, hechos, 'encontrado')].filter((x) => x.v !== ''); if (a >= 0) { ns[a].e = 'actual'; }
    const fl: F[] = [...xs.slice(1).map((_, i): F => [i, i + 1]), ...atajo.map((b, i): F => [i, b, 'nueva']), ...xs.slice(1, sig + 1).map((_, i): F => [n + i, n + i + 1]), ...atajo.slice(0, at).map((b, i): F => [n + i, n + b, 'nueva'])]; return { html: nodos(ns, fl, 204), frase };
  };
  return [foto(0, 0, 0, 'En verde, la flecha al siguiente. En amarillo, un atajo a cualquier nodo de la lista.'), ...xs.map((v, i) => foto(i + 1, 0, 0, `Se copia el ${v}, sin flechas, y se apunta: «la copia de este es aquella».`, i)), ...xs.map((v, i) => foto(n, Math.min(i + 1, n - 1), i + 1, `El atajo del ${v} va al ${xs[atajo[i]]}. El de su copia, a la copia del ${xs[atajo[i]]}.`, i)), foto(n, n - 1, n, 'Dos listas iguales y separadas. Ninguna flecha de abajo sube arriba.')];
}
/* Reto */
export function juntan(a: number[], b: number[], comunes: number[]): { en: number | null; laminas: Lamina[] } {
  const A = [...a, ...comunes, null], B = [...b, ...comunes, null], r1 = [...A, ...B], r2 = [...B, ...A], l: Lamina[] = [], v = (x: number | null) => (x === null ? '—' : x);
  const foto = (k: number, frase: string, ok = false) => l.push({ html: [r1, r2].map((r, f) => rotulo(f ? 'recorre b y después a' : 'recorre a y después b') + hilera(r.map(v), (i) => (i === k ? (ok ? 'encontrado' : 'actual') : i < k ? 'fuera' : ''))).join(''), frase });
  foto(0, `Una mide ${A.length - 1} y la otra, ${B.length - 1}. La raya es «se acabó».`); for (let k = 0; k < r1.length; k++) { const ok = r1[k] === r2[k]; if (k || ok) foto(k, ok ? (r1[k] === null ? 'Las dos se acaban a la vez: no comparten nada.' : `Los dos en el ${r1[k]}. Ahí se juntan.`) : r1[k] === null || r2[k] === null ? 'Una se acaba. Seguirá por el principio de la otra.' : `Uno en el ${r1[k]} y otro en el ${r2[k]}.`, ok); if (ok) return { en: r1[k], laminas: l }; }
  return { en: null, laminas: l };
}
export const enlaces: Record<string, Dibujo> = {
  'enl-feliz': { nombre: 'Una lista que no se ve', etiqueta: 'Empieza en', opciones: ['19', '4'], hace: (o) => feliz(Number(o)).laminas },
  'enl-entrada': { nombre: 'Dónde empieza el ciclo', hace: () => entrada(2, 4).laminas },
  'enl-palindromo': { nombre: 'Leer una lista por las dos puntas', etiqueta: 'Lista', opciones: ['1 2 3 2 1', '1 2 3'], hace: (o) => palindromo(o.split(' ').map(Number)).laminas },
  'enl-tramos': { nombre: 'Invertir por tramos', etiqueta: 'De cuántos', opciones: ['3', '2'], hace: (o) => tramos(8, Number(o)).laminas },
  'enl-mezcla': { nombre: 'Mezclar sin crear nodos', hace: () => mezcla([1, 4, 6], [2, 3, 7]).laminas },
  'enl-copia': { nombre: 'Copiar una lista con atajos', hace: () => copia([7, 3, 9], [2, 1, 0]) },
  'enl-juntan': { nombre: 'Dónde se juntan dos listas', hace: () => juntan([1, 2], [5], [8, 9]).laminas },
};
