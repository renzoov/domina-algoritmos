// Gráficos de la sección 66: diseñar estructuras de datos. Cada lámina sale de usar la estructura de verdad.
import { fila, hilera, operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rejilla, rotulo } from './red.ts';

/* 66.1 */
export function bolsa(ops: [string, number][]): { xs: number[]; laminas: Lamina[] } {
  const xs: number[] = [], d = new Map<number, number>(), l: Lamina[] = [];
  const foto = (frase: string, op = '', e: (i: number) => Estado = () => '') => l.push({ html: (op ? operacion(op) : '') + rotulo('lista') + hilera(xs.length ? xs : ['—'], (i) => (xs.length ? e(i) : 'fuera')) + rotulo('mapa: dónde está cada uno') + rejilla([d.size ? [...d.values()] : ['—']], () => '', { cab: d.size ? [...d.keys()] : [' '], w: 54, h: 34 }), frase });
  foto('Dos estructuras a la vez: una lista sin huecos y un mapa que dice la posición de cada número.');
  for (const [o, x] of ops) {
    if (o === 'meter') { if (d.has(x)) foto(`El ${x} ya está en el mapa. No entra.`, `meter ${x}`, (i) => (i === d.get(x) ? 'aviso' : '')); else { d.set(x, xs.length); xs.push(x); foto(`El ${x} va al final. El mapa apunta su posición: ${xs.length - 1}.`, `meter ${x}`, (i) => (i === xs.length - 1 ? 'actual' : '')); } continue; }
    const i = d.get(x)!; foto(`El mapa dice dónde está el ${x}: en la posición ${i}. Quitarlo de ahí dejaría un hueco.`, `sacar ${x}`, (j) => (j === i ? 'otro' : j === xs.length - 1 ? 'aviso' : '')); const u = xs.pop()!; d.delete(x); if (u !== x) { xs[i] = u; d.set(u, i); } foto(u === x ? 'Era el último: se quita y ya está.' : `El último, el ${u}, tapa el hueco. Su posición en el mapa cambia a ${i}.`, `sacar ${x}`, (j) => (j === i && u !== x ? 'encontrado' : ''));
  }
  foto(`Sin huecos, elegir al azar es fácil: un número del 0 al ${xs.length - 1}.`, 'elegir', () => 'celeste'); return { xs, laminas: l };
}
/* 66.2 */
export function lru(cabe: number, ops: [string, string][]): { queda: string[]; laminas: Lamina[] } {
  const o: string[] = [], l: Lamina[] = [], foto = (frase: string, op: string, x = '', c: Estado = 'actual') => l.push({ html: operacion(op) + rotulo('del más antiguo al más reciente') + fila('', Array.from({ length: cabe }, (_, i) => o[i] ?? '·'), (i) => (o[i] === undefined ? 'fuera' : o[i] === x ? c : i === 0 && o.length === cabe ? 'aviso' : '')), frase }); foto(`Caben ${cabe}. Un diccionario que recuerda el orden hace casi todo el trabajo.`, 'vacía');
  for (const [q, k] of ops) { const i = o.indexOf(k), op = `${q} ${k}`; if (q === 'leer') { if (i < 0) foto(`«${k}» no está.`, op); else { o.splice(i, 1); o.push(k); foto(`«${k}» sale y vuelve a entrar: ahora es la más reciente.`, op, k, 'encontrado'); } continue; } if (i >= 0) o.splice(i, 1); o.push(k); if (o.length > cabe) { const v = o.shift()!; foto(`No cabe «${k}». Se va la primera, «${v}»: es la que lleva más sin usarse.`, op, k); } else foto(`«${k}» entra al final.`, op, k); } return { queda: o, laminas: l };
}
/* 66.3 */
export function colaMin(xs: number[], quita: number): { salen: number[]; min: number; laminas: Lamina[] } {
  type P = [number, number]; const e: P[] = [], s: P[] = [], salen: number[] = [], l: Lamina[] = [], m = (p: P[]) => p.at(-1)?.[1] ?? Infinity, pon = (p: P[], x: number) => p.push([x, Math.min(x, m(p))]), min = () => Math.min(m(e), m(s));
  const pila = (n: string, p: P[]) => rotulo(n) + rejilla([p.length ? p.map((v) => v[0]) : ['—'], p.length ? p.map((v) => v[1]) : ['—']], (f, i): Estado => (p.length && i === p.length - 1 ? (f ? 'aviso' : 'actual') : ''), { lado: ['valor', 'mínimo'], w: 50, h: 32 }), foto = (frase: string) => l.push({ html: pila('entran (la cima, a la derecha)', e) + pila('salen', s) + operacion(Number.isFinite(min()) ? `mínimo ${min()}` : 'vacía'), frase }); foto('Una cola hecha con dos pilas. Cada número guarda el mínimo de su pila hasta él.');
  for (const x of xs) { pon(e, x); foto(`Entra el ${x}. En su pila, el mínimo es ${m(e)}.`); } for (let i = 0; i < quita; i++) { if (!s.length) { while (e.length) pon(s, e.pop()![0]); foto('Para sacar, se pasan todos a la otra pila. Quedan al revés: el primero que entró está en la cima. Los mínimos se calculan otra vez.'); } const v = s.pop()![0]; salen.push(v); foto(`Sale el ${v}. El mínimo de lo que queda es ${min()}.`); } return { salen, min: min(), laminas: l };
}
/* 66.4 */
type A = number | A[];
export function iterador(cosas: A[]): { sale: number[]; laminas: Lamina[] } {
  const t = (a: A): string => (Array.isArray(a) ? `[${a.map(t).join(' ')}]` : String(a)), p: [A[], number][] = [[cosas, 0]], sale: number[] = [], l: Lamina[] = [];
  const foto = (frase: string) => l.push({ html: rotulo('la pila: por dónde va en cada nivel') + (p.length ? p.map(([xs, i]) => fila('', xs.length ? xs.map(t) : ['vacía'], (j) => (j < i || !xs.length ? 'fuera' : j === i ? 'actual' : ''))).join('') : operacion('vacía')) + fila('han salido', sale, () => 'encontrado'), frase }); foto('Una lista con listas dentro. La pila solo recuerda dónde se ha quedado en cada nivel.');
  while (p.length) { const n = p.at(-1)!, [xs, i] = n; if (i === xs.length) { p.pop(); foto(xs.length ? 'Este nivel se ha acabado: fuera de la pila.' : 'Una lista vacía: fuera, sin dar nada.'); continue; } n[1]++; const c = xs[i]; if (Array.isArray(c)) { p.push([c, 0]); foto(`Lo siguiente es una lista, ${t(c)}: se apila y se entra en ella.`); } else { sale.push(c); foto(`Es un número: sale el ${c}, y se para hasta que pidan otro.`); } } return { sale, laminas: l };
}
/* 66.5 */
export function cubo(caben: number, ts: number[]): { pasan: boolean[]; laminas: Lamina[] } {
  let f = caben, antes = 0; const pasan: boolean[] = [], l: Lamina[] = [], dib = () => svg('0 0 430 150', `<path d="M150 20V130H280V20" fill="none" stroke="${VIOLETA}" stroke-width="4"/>${Array.from({ length: caben }, (_, i) => `<circle cx="215" cy="${112 - i * 34}" r="14" fill="${i < f ? AMARILLO : 'none'}" stroke="${i < f ? AMARILLO : '#5b4a77'}" stroke-width="2"/>`).join('')}<text x="335" y="84" font-size="15" fill="${CELESTE}">${f} de ${caben}</text>`, 'mapa');
  const foto = (frase: string, i = -1) => l.push({ html: dib() + rejilla([ts, ts.map((_, j) => (pasan[j] === undefined ? '' : pasan[j] ? 'sí' : 'no'))], (r, j): Estado => (j === i ? 'actual' : r && pasan[j] !== undefined ? (pasan[j] ? 'encontrado' : 'otro') : ''), { lado: ['segundo', '¿pasa?'], w: 46, h: 32 }), frase }); foto(`Un cubo con ${caben} fichas. Cada petición gasta una. Cada segundo cae otra, si cabe.`);
  ts.forEach((t, i) => { const g = t - antes, a = f; f = Math.min(caben, f + g); antes = t; const p = f >= 1; if (p) f--; pasan.push(p); foto(`${g ? `${g === 1 ? 'Ha pasado 1 segundo' : `Han pasado ${g} segundos`}: de ${a} a ${a + g > caben ? `${caben}, que no caben más` : `${a + g}`}. ` : ''}${p ? `Pasa y gasta una: ${f === 1 ? 'queda 1' : `quedan ${f}`}.` : 'No hay fichas: rechazada.'}`, i); }); return { pasan, laminas: l };
}
/* 66.6 */
export function linea(sigue: string[], ms: [string, string][], k: number): { sale: string[]; laminas: Lamina[] } {
  const g = [...new Set(ms.map((m) => m[0]))], de = g.map((q) => ms.map((m, i) => ({ t: m[1], i, q: m[0] })).filter((m) => m.q === q)), i = de.map((x) => x.length - 1), sale: string[] = [], l: Lamina[] = [], W = Math.max(...de.map((x) => x.length));
  const foto = (frase: string, ahora = '') => l.push({ html: rejilla(de.map((x) => Array.from({ length: W }, (_, c) => x[c]?.t ?? '')), (f, c): Estado => { const m = de[f][c]; return !m || !sigue.includes(g[f]) ? 'fuera' : m.t === ahora ? 'actual' : c > i[f] ? 'encontrado' : c === i[f] ? 'celeste' : ''; }, { lado: g, w: 60, h: 34 }) + fila(`los ${k} más nuevos`, sale, () => 'encontrado'), frase }); foto('Cada quien tiene sus mensajes en orden; el número dice cuándo se escribió. En celeste, el más nuevo de cada persona que Ana ve.');
  while (sale.length < k) { let m = -1; de.forEach((x, f) => { if (sigue.includes(g[f]) && i[f] >= 0 && (m < 0 || x[i[f]].i > de[m][i[m]].i)) m = f; }); if (m < 0) break; const c = de.flatMap((x, f) => (sigue.includes(g[f]) && i[f] >= 0 ? [x[i[f]].t] : [])), v = de[m][i[m]--].t; sale.push(v); foto(`${c.length > 1 ? `Entre ${lista(c)}, el más nuevo es ${v}.` : `Solo queda ${v}.`} ${i[m] >= 0 ? `Ahora compite el anterior de ${g[m]}.` : `A ${g[m]} no le quedan más.`}`, v); } return { sale, laminas: l };
}
/* Reto */
export function historia(ps: [string, number][], t: number): { es: string | null; laminas: Lamina[] } {
  const l: Lamina[] = []; let a = 0, b = ps.length; const foto = (frase: string, m = -1, fin = -1) => l.push({ html: rejilla([ps.map((p) => p[1]), ps.map((p) => p[0])], (_, i): Estado => (i === fin ? 'encontrado' : i === m ? 'actual' : i < a - 1 || i >= b ? 'fuera' : ''), { lado: ['momento', 'valor'], w: 70, h: 36 }) + operacion(`lee «luz» en el ${t}`), frase }); foto('La historia de una llave: nunca se borra, solo se añade al final. Está en orden de momento.');
  while (a < b) { const m = (a + b) >> 1, si = ps[m][1] <= t; if (si) a = m + 1; else b = m; foto(si ? `${ps[m][1]} no pasa de ${t}: vale, pero puede haber otro más a la derecha.` : `${ps[m][1]} es después de ${t}: todavía no había pasado.`, m); } foto(a ? `El último de los que valen: en el momento ${t}, la luz estaba ${ps[a - 1][0]}.` : 'Entonces todavía no había nada.', -1, a - 1); return { es: a ? ps[a - 1][0] : null, laminas: l };
}
const MS: [string, string][] = [['Luis', 'm1'], ['Eva', 'm2'], ['Sara', 'm3'], ['Luis', 'm4'], ['Ana', 'm5']];
export const MENSAJES = MS;
export const disena: Record<string, Dibujo> = {
  'dis-bolsa': { nombre: 'Lista y mapa', hace: () => bolsa([['meter', 5], ['meter', 7], ['meter', 5], ['meter', 9], ['sacar', 5]]).laminas },
  'dis-lru': { nombre: 'Una LRU con un diccionario en orden', hace: () => lru(2, [['guardar', 'a'], ['guardar', 'b'], ['leer', 'a'], ['guardar', 'c'], ['leer', 'b']]).laminas },
  'dis-colamin': { nombre: 'Una cola que sabe su mínimo', hace: () => colaMin([5, 3, 4], 2).laminas },
  'dis-iterador': { nombre: 'Iterar lo anidado', hace: () => iterador([1, [2, [3]], [], 4]).laminas },
  'dis-cubo': { nombre: 'El cubo de fichas', hace: () => cubo(3, [0, 0, 0, 0, 1, 1, 5]).laminas },
  'dis-linea': { nombre: 'La línea de tiempo', hace: () => linea(['Ana', 'Luis', 'Eva'], MS, 3).laminas },
  'dis-historia': { nombre: 'El valor en su momento', etiqueta: 'Momento', opciones: ['8', '3', '30'], hace: (o) => historia([['verde', 5], ['roja', 9], ['azul', 14], ['verde', 20]], Number(o)).laminas },
};
