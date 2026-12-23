// Gráficos de la sección 30: sumas de prefijos, segmentos, Fenwick, tabla dispersa, intervalos y saltos binarios.
import { arbol, hilera, operacion, type Estado, type T } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

interface Bloque { a: number; b: number; v: string | number; e?: Estado }
const COLOR: Partial<Record<Estado, string>> = { actual: LIMA, encontrado: '#00e676', otro: '#ff7cc4', aviso: AMARILLO, celeste: CELESTE };
/** Filas de bloques: cada uno ocupa las casillas que resume */
const bloques = (filas: Bloque[][], n: number, ini = 0) => { const w = 424 / n; return svg(`0 0 430 ${24 + filas.length * 42}`, Array.from({ length: n }, (_, i) => `<text x="${3 + (i + 0.5) * w}" y="9" font-size="12" fill="${CELESTE}">${i + ini}</text>`).join('') + filas.map((f, y) => f.map(({ a, b, v, e = '' }) => `<rect x="${4.5 + a * w}" y="${20 + y * 42}" width="${(b - a + 1) * w - 3}" height="36" fill="${COLOR[e] ?? (e === 'fuera' ? '#120c1d' : '#1f1433')}" stroke="${e === 'fuera' ? '#6b5b8a' : VIOLETA}" stroke-width="2"/><text x="${3 + ((a + b + 1) / 2) * w}" y="${38.5 + y * 42}" font-size="15" fill="${COLOR[e] ? '#0b0712' : e === 'fuera' ? '#8f80ad' : '#fff'}">${v}</text>`).join('')).join(''), 'mapa'); };
const tramo = (o: string) => o.split(' a ').map(Number) as [number, number];
export const OCHO = [3, 1, 4, 1, 5, 9, 2, 6];

export function prefijos(o: string, xs = OCHO): { laminas: Lamina[]; suma: number } {
  const [a, b] = tramo(o), p = [0]; for (const x of xs) p.push(p.at(-1)! + x); const nom = (t: string) => `<p style="margin:8px 0 2px;font-family:var(--mono);color:${AMARILLO}">${t}</p>`, l: Lamina[] = [], f = (e: (i: number) => Estado, q: (i: number) => Estado, frase: string, hasta = p.length) => l.push({ html: operacion(`suma ${o}`) + nom('datos') + hilera(xs, e) + nom('sumas') + hilera(p.map((x, i) => (i < hasta ? x : '')), q), frase });
  f(() => '', (i) => (i ? '' : 'actual'), 'La primera suma es 0: todavía no hay nada sumado.', 1); f((i) => (i === 2 ? 'actual' : i < 2 ? 'aviso' : ''), (i) => (i === 3 ? 'actual' : i === 2 ? 'aviso' : ''), `Cada suma es la anterior más un dato: ${p[2]} + ${xs[2]} = ${p[3]}.`, 4); f(() => '', () => '', 'Una sola pasada, y la tabla está lista.');
  f((i) => (i <= b ? 'encontrado' : ''), (i) => (i === b + 1 ? 'encontrado' : ''), `La suma ${b + 1} tiene todo desde el principio hasta la posición ${b}: ${p[b + 1]}.`); f((i) => (i < a ? 'otro' : i <= b ? 'encontrado' : ''), (i) => (i === b + 1 ? 'encontrado' : i === a ? 'otro' : ''), a ? `Sobra lo de antes de la ${a}, que es la suma ${a}: ${p[a]}. Queda ${p[b + 1]} − ${p[a]} = ${p[b + 1] - p[a]}.` : `No sobra nada: ${p[b + 1]} − 0 = ${p[b + 1]}.`); return { laminas: l, suma: p[b + 1] - p[a] };
}
class Seg {
  n: number; t: number[]; m: number[];
  constructor(xs: number[]) { this.n = xs.length; this.t = [...Array(this.n).fill(0), ...xs]; this.m = Array(2 * this.n).fill(0); for (let i = this.n - 1; i; i--) this.t[i] = this.t[2 * i] + this.t[2 * i + 1]; }
  dibuja(e: (i: number) => Estado) { const filas: Bloque[][] = []; for (let k = 1; k <= this.n; k *= 2) filas.push(Array.from({ length: k }, (_, j) => { const w = this.n / k, i = k + j; return { a: j * w, b: (j + 1) * w - 1, v: this.t[i] + (this.m[i] ? ` (+${this.m[i]})` : ''), e: e(i) }; })); return bloques(filas, this.n); }
}
export function consulta(o: string): { laminas: Lamina[]; suma: number; usados: number } {
  const [a, b] = tramo(o), s = new Seg(OCHO), l: Lamina[] = [], e = new Map<number, Estado>(), us: number[] = [], f = (frase: string, x?: number) => l.push({ html: operacion(`suma ${o}`) + s.dibuja((i) => (i === x && !e.has(i) ? 'actual' : e.get(i) ?? '')), frase });
  f('Abajo, los datos. Cada bloque es la suma de los dos que tiene debajo.');
  const ve = (i: number, x: number, y: number) => { if (y < a || x > b) { e.set(i, 'fuera'); f(`${x === y ? `La posición ${x}` : `El tramo ${x}-${y}`} queda fuera: no se mira.`, i); return; } if (a <= x && y <= b) { e.set(i, 'encontrado'); us.push(s.t[i]); f(x === y ? `La posición ${x} está dentro: se toma el ${s.t[i]}.` : `El tramo ${x}-${y} está entero dentro: se toma su suma, ${s.t[i]}, sin bajar.`, i); return; } f(`El tramo ${x}-${y} está dentro solo en parte: hay que bajar.`, i); e.set(i, 'aviso'); const m = (x + y) >> 1; ve(2 * i, x, m); ve(2 * i + 1, m + 1, y); };
  ve(1, 0, 7); const suma = us.reduce((x, y) => x + y, 0); f(us.length > 1 ? `${us.join(' + ')} = ${suma}. Han bastado ${us.length} bloques.` : `La respuesta es ${suma}, con un solo bloque.`); return { laminas: l, suma, usados: us.length };
}
export function cambia(p = 4, v = 0): { laminas: Lamina[]; t: number[] } {
  const s = new Seg(OCHO), l: Lamina[] = [], op = operacion(`la posición ${p} pasa a ${v}`), hechos: number[] = []; l.push({ html: op + s.dibuja((i) => (i === 8 + p ? 'actual' : '')), frase: `Se cambia un dato: el ${OCHO[p]} pasa a ser ${v}.` });
  for (let i = 8 + p; i; i >>= 1) { s.t[i] = i >= 8 ? v : s.t[2 * i] + s.t[2 * i + 1]; l.push({ html: op + s.dibuja((x) => (x === i ? 'actual' : hechos.includes(x) ? 'encontrado' : '')), frase: i >= 8 ? 'Primero, abajo.' : `El de encima se vuelve a sumar: ${s.t[2 * i]} + ${s.t[2 * i + 1]} = ${s.t[i]}.` }); hechos.push(i); }
  l.push({ html: op + s.dibuja((i) => (hechos.includes(i) ? 'encontrado' : '')), frase: `Solo han cambiado ${hechos.length} bloques: uno por nivel. Los demás no contienen esa posición.` }); return { laminas: l, t: s.t };
}
export function perezoso(): { laminas: Lamina[]; suma: number; total: number } {
  const s = new Seg(OCHO), l: Lamina[] = []; let op = '', e = new Map<number, Estado>(); const f = (frase: string, x?: number) => l.push({ html: operacion(op) + s.dibuja((i) => (i === x ? 'actual' : e.get(i) ?? '')), frase });
  const pon = (i: number, w: number, d: number) => { s.t[i] += d * w; if (w > 1) s.m[i] += d; }, baja = (i: number, w: number) => { if (s.m[i]) { const d = s.m[i]; pon(2 * i, w / 2, d); pon(2 * i + 1, w / 2, d); s.m[i] = 0; e.set(2 * i, 'aviso'); e.set(2 * i + 1, 'aviso'); f(`Hay que pasar por aquí, y tenía apuntado +${d}. Se reparte a sus dos mitades.`, i); } };
  const suma = (a: number, b: number, d: number, i = 1, x = 0, y = 7): void => { if (y < a || x > b) return; if (a <= x && y <= b) { pon(i, y - x + 1, d); f(y > x ? `El tramo ${x}-${y} entra entero: ${y - x + 1} casillas × ${d} = ${d * (y - x + 1)} más. Se apunta +${d} y no se baja.` : `La posición ${x} recibe ${d}.`, i); return; } baja(i, y - x + 1); const m = (x + y) >> 1; suma(a, b, d, 2 * i, x, m); suma(a, b, d, 2 * i + 1, m + 1, y); s.t[i] = s.t[2 * i] + s.t[2 * i + 1]; };
  const pide = (a: number, b: number, i = 1, x = 0, y = 7): number => { if (y < a || x > b) return 0; if (a <= x && y <= b) { e.set(i, 'encontrado'); f(`El tramo ${x}-${y} está entero dentro: se toma ${s.t[i]}.`); return s.t[i]; } baja(i, y - x + 1); const m = (x + y) >> 1; return pide(a, b, 2 * i, x, m) + pide(a, b, 2 * i + 1, m + 1, y); };
  op = 'sumar 10 a las posiciones 0 a 3'; f('Hay que sumar 10 a cuatro datos. ¿Cuántos bloques se tocan?'); suma(0, 3, 10); f(`La raíz se vuelve a sumar: ${s.t[1]}. Los de debajo siguen con el valor viejo, y no importa.`, 1); op = 'suma 2 a 5'; e = new Map(); const r = pide(2, 5); f(`En total, ${r}. Las posiciones 0 y 1 siguen sin tocar: nadie ha preguntado por ellas.`); return { laminas: l, suma: r, total: s.t[1] };
}
const bajo = (i: number) => i & -i;
export function fenwick(o: string): { laminas: Lamina[]; valor: number } {
  const n = 8, t = Array(n + 1).fill(0), l: Lamina[] = []; OCHO.forEach((x, k) => { for (let i = k + 1; i <= n; i += bajo(i)) t[i] += x; }); const e = new Map<number, Estado>(), op = operacion(o.toLowerCase()), f = (frase: string) => l.push({ html: op + bloques([...[8, 4, 2, 1].map((w) => Array.from({ length: n }, (_, k) => k + 1).filter((i) => bajo(i) === w).map((i) => ({ a: i - w, b: i - 1, v: `${t[i]}`, e: e.get(i) }))), OCHO.map((x, i) => ({ a: i, b: i, v: x + (o.startsWith('Sumar') && i === 2 && e.size ? 10 : 0), e: 'fuera' as Estado }))], n, 1), frase });
  f('Abajo, los datos, que no hace falta guardar. Cada bloque suma un tramo y se llama como su última posición.'); let r = 0;
  if (o.startsWith('Primeros')) { const us: number[] = []; for (let i = Number(o.split(' ')[1]); i; i -= bajo(i)) { e.set(i, 'encontrado'); r += t[i]; us.push(t[i]); f(`Bloque ${i}, en binario ${i.toString(2)}: suma ${t[i]}. Se quita su último 1${i - bajo(i) ? ` y queda ${i - bajo(i)}` : ': queda 0, y se acaba'}.`); } f(`${us.join(' + ')} = ${r}. ${us.length} ${us.length === 1 ? 'bloque' : 'bloques'}.`); return { laminas: l, valor: r }; }
  for (let i = 3; i <= n; i += bajo(i)) { t[i] += 10; e.set(i, 'actual'); f(`El bloque ${i} contiene la posición 3: ahora vale ${t[i]}. ${i + bajo(i) <= n ? `${i} + ${bajo(i)} = ${i + bajo(i)}, el siguiente.` : 'El siguiente se sale: fin.'}`); e.set(i, 'encontrado'); } return { laminas: l, valor: t[8] };
}
export const SIETE = [5, 2, 4, 7, 1, 3, 6];
export function dispersa(o: string): { laminas: Lamina[]; minimo: number } {
  const [a, b] = tramo(o), n = SIETE.length, t = [SIETE]; for (let w = 1; 2 * w <= n; w *= 2) { const u = t.at(-1)!; t.push(Array.from({ length: n - 2 * w + 1 }, (_, i) => Math.min(u[i], u[i + w]))); }
  const l: Lamina[] = [], nom = (k: number) => `<p style="margin:8px 0 2px;font-family:var(--mono);color:${AMARILLO}">mínimos de tramos de ${2 ** k}</p>`, f = (e: (k: number, i: number) => Estado, frase: string, hasta = t.length) => l.push({ html: operacion(`mínimo ${o}`) + t.slice(0, hasta).map((_, k) => nom(k) + hilera(SIETE.map((_, i) => t[k][i] ?? ''), (i) => (i < t[k].length ? e(k, i) : 'fuera'))).join(''), frase });
  f(() => '', 'La primera fila son los datos: mínimos de tramos de 1.', 1); f((k, i) => (k === 1 && i === 1 ? 'actual' : k === 0 && (i === 1 || i === 2) ? 'aviso' : ''), `Segunda fila: el mínimo de cada dos seguidos. En la posición 1, entre ${t[0][1]} y ${t[0][2]}: ${t[1][1]}.`, 2); f((k, i) => (k === 2 && i === 1 ? 'actual' : k === 1 && (i === 1 || i === 3) ? 'aviso' : ''), `Tercera: de cada cuatro, juntando dos de dos. En la 1, entre ${t[1][1]} y ${t[1][3]}: ${t[2][1]}.`);
  const k = Math.floor(Math.log2(b - a + 1)), w = 2 ** k, j = b - w + 1, r = Math.min(t[k][a], t[k][j]); f((q, i) => (q === 0 && i >= a && i <= b ? 'celeste' : ''), `El tramo mide ${b - a + 1}. La potencia de 2 más grande que cabe es ${w}.`); f((q, i) => (q === k && (i === a || i === j) ? 'encontrado' : q === 0 && i >= a && i <= b ? 'celeste' : ''), a === j ? `Es justo ${w}: un solo bloque, el que empieza en ${a}. El mínimo es ${r}.` : `Un bloque empieza en ${a}, y otro acaba en ${b}. ${j <= a + w - 1 ? 'Se pisan, y no pasa nada. ' : ''}El menor de ${t[k][a]} y ${t[k][j]} es ${r}.`); return { laminas: l, minimo: r };
}
export const CITAS = [[1, 3], [2, 8], [5, 6], [7, 12], [10, 11], [14, 15]];
export function intervalos(o: string): { laminas: Lamina[]; hay: number } {
  const [a, b] = tramo(o), mx = new Map<string, number>(), id = (i: number) => CITAS[i].join('-'), haz = (x: number, y: number): T | null => { if (x > y) return null; const m = (x + y) >> 1, h = [haz(x, m - 1), haz(m + 1, y)]; mx.set(id(m), Math.max(CITAS[m][1], ...h.map((z) => (z ? mx.get(String(z.v))! : 0)))); return { v: id(m), h }; }, t = haz(0, CITAS.length - 1)!, e = new Map<string, Estado>(), l: Lamina[] = [];
  const f = (frase: string, x = '') => l.push({ html: operacion(`chocan con ${a}-${b}`) + arbol(t, { e: (v) => (v === x ? 'actual' : e.get(String(v)) ?? ''), marca: (v) => `máx ${mx.get(String(v))}`, paso: 76, alto: 216 }), frase }); let hay = 0; f('Ordenados por el inicio. Debajo de cada uno, el final más tardío de su subárbol.');
  const ve = (n: T | null): void => { if (!n) return; const v = String(n.v), [i, z] = v.split('-').map(Number); if (mx.get(v)! < a) { const fuera = (q: T | null | undefined) => { if (q) { e.set(String(q.v), 'fuera'); q.h!.forEach(fuera); } }; fuera(n); f(`Aquí todo acaba en ${mx.get(v)} o antes, y buscamos desde ${a}. Se descarta el subárbol entero.`); return; } ve(n.h![0]); const si = i <= b && z >= a; if (si) hay++; e.set(v, si ? 'encontrado' : 'aviso'); f(si ? `${v} choca con ${a}-${b}: empieza en ${i} y acaba en ${z}.` : i > b ? `${v} empieza después del ${b}: no choca. Lo de su derecha empieza aún más tarde y tampoco se mira.` : `${v} acaba antes del ${a}: no choca.`, si ? '' : v); if (i <= b) ve(n.h![1]); }; ve(t);
  f(hay ? `Chocan ${hay}.` : 'No choca ninguno: ese rato está libre.'); return { laminas: l, hay };
}
export const PADRES = [-1, 0, 1, 2, 3, 4, 1, 6, 7];
export function comun(o: string): { laminas: Lamina[]; r: number } {
  let [a, b] = o.split(' y ').map(Number); const prof = PADRES.map((_, v) => { let c = 0; while (PADRES[v] >= 0) { v = PADRES[v]; c++; } return c; }), sube = (v: number, k: number) => { while (k--) v = Math.max(0, PADRES[v]); return v; }, nodo = (v: number): T => ({ v, h: PADRES.flatMap((p, i) => (p === v ? [nodo(i)] : [])) }), l: Lamina[] = [], f = (frase: string, r = -1) => l.push({ html: operacion(`ancestro común de ${o}`) + arbol(nodo(0), { e: (v) => (v === r ? 'encontrado' : v === a || v === b ? 'actual' : ''), paso: 48, alto: 292, ancho: 90 }), frase });
  f(`El ${a} está a profundidad ${prof[a]}, y el ${b}, a profundidad ${prof[b]}.`); if (prof[a] < prof[b]) [a, b] = [b, a]; for (let k = 4; k; k >>= 1) if (prof[a] - prof[b] >= k) { const x = a; a = sube(a, k); f(`Se igualan: el ${x} sube ${k} y llega al ${a}.`); } if (a === b) { f(`Los dos son el mismo: el ${a} es ancestro del otro, y es la respuesta.`, a); return { laminas: l, r: a }; }
  for (let k = 4; k; k >>= 1) { const x = sube(a, k), y = sube(b, k); if (x === y) f(`Saltar ${k} lleva a los dos al ${x}. Quizá es demasiado arriba: no se salta.`); else { a = x; b = y; f(`Saltar ${k} lleva a sitios distintos, ${x} y ${y}: todavía no se juntan. Se salta.`); } } const r = PADRES[a]; f(`Están justo debajo del punto donde se juntan. Su padre es el ${r}: esa es la respuesta.`, r); return { laminas: l, r };
}
export const rangos: Record<string, Dibujo> = {
  'rango-prefijos': { nombre: 'Sumas de prefijos', etiqueta: 'Tramo', opciones: ['2 a 5', '0 a 3', '6 a 7'], hace: (o) => prefijos(o).laminas },
  'rango-consulta': { nombre: 'Preguntar a un árbol de segmentos', etiqueta: 'Tramo', opciones: ['2 a 6', '0 a 3', '1 a 7'], hace: (o) => consulta(o).laminas },
  'rango-cambia': { nombre: 'Cambiar un dato', hace: () => cambia().laminas },
  'rango-perezoso': { nombre: 'Una actualización perezosa', hace: () => perezoso().laminas },
  'rango-fenwick': { nombre: 'Árbol de Fenwick', etiqueta: 'Operación', opciones: ['Primeros 6', 'Primeros 7', 'Sumar 10 en la 3'], hace: (o) => fenwick(o).laminas },
  'rango-dispersa': { nombre: 'Una tabla dispersa', etiqueta: 'Tramo', opciones: ['1 a 6', '0 a 3', '2 a 4'], hace: (o) => dispersa(o).laminas },
  'rango-intervalos': { nombre: 'Un árbol de intervalos', etiqueta: 'Buscar', opciones: ['6 a 7', '4 a 4', '13 a 13'], hace: (o) => intervalos(o).laminas },
  'rango-saltos': { nombre: 'Ancestro común con saltos', etiqueta: 'Nodos', opciones: ['5 y 8', '5 y 3', '8 y 2'], hace: (o) => comun(o).laminas },
};
