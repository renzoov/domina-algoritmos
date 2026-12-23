// Gráficos de la sección 42: fuerza bruta.
import { hilera, operacion } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { rejilla } from './red.ts';

export const LISTA = [2, 9, 5, 1, 7, 4];
export function parejas(objetivo: number): { probadas: number; par: number[]; laminas: Lamina[] } {
  const l: Lamina[] = [{ html: hilera(LISTA), frase: `¿Qué dos números suman ${objetivo}? Se prueban todas las parejas, en orden.` }]; let k = 0;
  for (let i = 0; i < LISTA.length; i++) for (let j = i + 1; j < LISTA.length; j++) { k++; const s = LISTA[i] + LISTA[j], si = s === objetivo; l.push({ html: operacion(`pareja ${k}`) + hilera(LISTA, (x) => (x === i || x === j ? (si ? 'encontrado' : 'actual') : x < i ? 'fuera' : '')), frase: `${LISTA[i]} + ${LISTA[j]} = ${s}. ${si ? `Encontrada, en el intento ${k}.` : 'No es.'}` }); if (si) return { probadas: k, par: [LISTA[i], LISTA[j]], laminas: l }; }
  l.push({ html: hilera(LISTA, () => 'fuera'), frase: `Se han probado las ${k} parejas. Ninguna suma ${objetivo}, y es seguro.` }); return { probadas: k, par: [], laminas: l };
}
export function claves(letras: string[], largo: number): string[] { const r: string[] = []; for (let n = 0; n < letras.length ** largo; n++) { let x = n, t = ''; for (let i = 0; i < largo; i++) { t = letras[x % letras.length] + t; x = Math.floor(x / letras.length); } r.push(t); } return r; }
function todas(o: string): Lamina[] {
  const sub = o === 'Subconjuntos', cs = sub ? claves(['0', '1'], 3) : claves(['a', 'b', 'c'], 2), cab = sub ? ['pan', 'sal', 'té'] : ['1.ª', '2.ª'], por = sub ? 4 : 3, l: Lamina[] = [];
  cs.forEach((c, k) => { const dentro = sub ? cab.filter((_, i) => c[i] === '1') : []; l.push({ html: rejilla([[...c].map((x) => (sub ? (x === '1' ? 'sí' : 'no') : x))].flat().length ? [[...c].map((x) => (sub ? (x === '1' ? 'sí' : 'no') : x))] : [], (_, i) => (sub ? (c[i] === '1' ? 'encontrado' : '') : 'actual'), { cab, w: 70, h: 40 }) + rejilla(Array.from({ length: Math.ceil(cs.length / por) }, (_, f) => cs.slice(f * por, f * por + por).map((x, i) => (f * por + i <= k ? x : '·'))), (f, i) => (f * por + i === k ? 'actual' : f * por + i < k ? 'encontrado' : 'fuera'), { w: 64, h: 28 }), frase: `Opción ${k + 1} de ${cs.length}: ${sub ? (dentro.length ? dentro.join(' y ') : 'nada') : `«${c}»`}.` }); }); return l;
}
export const PASOS: Record<string, (n: number) => number> = { 'Parejas': (n) => (n * (n - 1)) / 2, 'Subconjuntos': (n) => 2 ** n, 'Órdenes': (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; } };
export function tiempo(pasos: number): string { const s = pasos / 1e8, u: [number, string, string][] = [[31557600 * 1e6, 'millón de años', 'millones de años'], [31557600, 'año', 'años'], [86400, 'día', 'días'], [3600, 'hora', 'horas'], [60, 'minuto', 'minutos'], [1, 'segundo', 'segundos'], [0.001, 'ms', 'ms']]; for (const [d, uno, mas] of u) if (s >= d) { const k = Math.round(s / d); return `${k.toLocaleString('es').replaceAll('.', ' ')} ${k === 1 ? uno : mas}`; } return 'nada'; }
export const corto = (x: number) => (x < 1e6 ? String(x).replace(/\B(?=(\d{3})+$)/g, ' ') : x < 1e9 ? `${Math.round(x / 1e6)} mill.` : `10^${Math.floor(Math.log10(x))}`);
function tarda(o: string): Lamina[] {
  const ns = { Parejas: [10, 100, 1000, 10000, 100000], Subconjuntos: [10, 20, 30, 40, 50], 'Órdenes': [5, 8, 10, 12, 15] }[o]!, f = PASOS[o], fs = ns.map((n) => [n, corto(f(n)), tiempo(f(n))]);
  return ns.map((n, k) => { const s = f(n) / 1e8; return { html: rejilla(fs.map((r, i) => (i <= k ? r : ['', '', ''])), (r) => (r > k ? 'fuera' : f(ns[r]) / 1e8 < 1 ? 'encontrado' : f(ns[r]) / 1e8 < 60 ? 'aviso' : 'otro'), { cab: ['n', 'opciones', 'tiempo'], w: 134, h: 34 }), frase: `Con n = ${n} hay ${corto(f(n))} opciones: ${s < 0.001 ? 'ni se nota' : tiempo(f(n))}. ${s < 1 ? 'Fuerza bruta, sin dudar.' : s < 60 ? 'Se puede esperar.' : 'Hay que buscar otra idea.'}` }; });
}
export const lenta = (xs: number[]) => { let m = -Infinity; xs.forEach((a, i) => xs.forEach((b, j) => { if (i < j) m = Math.max(m, a + b); })); return m; };
export const rapida = (xs: number[]) => { let a = 0, b = 0; for (const x of xs) if (x > a) { b = a; a = x; } else if (x > b) b = x; return a + b; };
function contraste(): Lamina[] {
  const cs = [[4, 1, 7], [2, 9], [3, 3, 1], [0, 5, 2], [-1, -1]], fs = cs.map((c) => [c.join(' '), lenta(c), rapida(c)]);
  return cs.map((c, k) => { const mal = lenta(c) !== rapida(c); return { html: rejilla(fs.map((r, i) => (i <= k ? r : ['', '', ''])), (r, col) => (r > k ? 'fuera' : fs[r][1] !== fs[r][2] && col ? 'otro' : r === k ? 'actual' : 'encontrado'), { cab: ['caso', 'lenta', 'rápida'], w: 120, h: 34 }), frase: mal ? `Con ${c.join(' y ')} no coinciden: la lenta da ${lenta(c)}, y la rápida, ${rapida(c)}. Hay un fallo.` : `Con ${c.join(', ')} las dos dan ${lenta(c)}. Bien, el siguiente.` }; });
}
export const fuerza: Record<string, Dibujo> = {
  'fue-parejas': { nombre: 'Probar todas las parejas', etiqueta: 'Objetivo', opciones: ['Suman 12', 'Suman 20'], hace: (o) => parejas(Number(o.slice(6))).laminas }, 'fue-todas': { nombre: 'Generar todas las opciones', etiqueta: 'Qué', opciones: ['Palabras', 'Subconjuntos'], hace: todas },
  'fue-tiempo': { nombre: 'Cuánto tarda', etiqueta: 'Se prueban', opciones: ['Parejas', 'Subconjuntos', 'Órdenes'], hace: tarda }, 'fue-contraste': { nombre: 'Comparar dos soluciones', hace: contraste },
};
