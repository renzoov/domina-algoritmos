// Gráficos de la sección 59: pila y cola monótonas. Cada lámina sale de ejecutar el algoritmo.
import { hilera, operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { COLOR, lista, rotulo } from './red.ts';

/** Barras con su valor encima y su posición debajo. «caja» es un rectángulo: desde, hasta y alto */
export function barras(xs: number[], e: (i: number) => Estado = () => '', caja?: [number, number, number]): string {
  const w = Math.min(56, 400 / xs.length), min = Math.min(0, ...xs), max = Math.max(...xs), u = 120 / (max - min || 1), x0 = 215 - (xs.length * w) / 2, Y = (v: number) => 145 - (v - min) * u;
  return svg('0 0 430 172', `${xs.map((v, i) => { const c = COLOR[e(i)], f = e(i) === 'fuera'; return `<rect x="${x0 + i * w + 2}" y="${Y(v)}" width="${w - 4}" height="${145 - Y(v)}" fill="${c ?? (f ? '#120c1d' : '#33205a')}" stroke="${f ? '#4a3d66' : VIOLETA}" stroke-width="2"/><text x="${x0 + i * w + w / 2}" y="${Y(v) - 10}" font-size="14" fill="${f ? '#8f80ad' : '#fff'}">${v}</text><text x="${x0 + i * w + w / 2}" y="160" font-size="12" fill="${CELESTE}">${i}</text>`; }).join('')}${caja ? `<rect x="${x0 + caja[0] * w + 1}" y="${Y(caja[2])}" width="${(caja[1] - caja[0]) * w - 2}" height="${145 - Y(caja[2])}" fill="${AMARILLO}" fill-opacity="0.35" stroke="${AMARILLO}" stroke-width="3"/>` : ''}`, 'mapa');
}
const pilaDe = (p: number[], xs: number[], nombre = 'pila', e: (i: number) => Estado = () => 'celeste') => rotulo(nombre) + (p.length ? hilera(p.map((i) => xs[i]), e, (k) => p[k]) : operacion('—'));

/* 59.1 */
export function vista(xs: number[]): { quedan: number[]; laminas: Lamina[] } {
  const p: number[] = [], l: Lamina[] = [], foto = (i: number, frase: string) => l.push({ html: barras(xs, (k) => (k === i ? 'actual' : p.includes(k) ? 'celeste' : k < i ? 'fuera' : '')) + pilaDe(p, xs, 'ven el mar, de momento'), frase }); foto(-1, 'El mar está a la derecha. Un edificio lo ve si no tiene delante ninguno igual o más alto.');
  xs.forEach((h, i) => { const f: number[] = []; while (p.length && xs[p.at(-1)!] <= h) f.push(xs[p.pop()!]); p.push(i); foto(i, f.length ? `Llega el de ${h}: tapa ${f.length === 1 ? 'al' : 'a los'} de ${lista(f)}. Fuera de la pila, para siempre.` : i ? `Llega el de ${h}: no tapa a nadie. Entra.` : `El de ${h} entra: aún no tiene nada delante.`); });
  l.push({ html: barras(xs, (k) => (p.includes(k) ? 'encontrado' : 'fuera')) + pilaDe(p, xs, 'ven el mar', () => 'encontrado'), frase: `Lo ven ${p.length}. En la pila, siempre de más alto a más bajo.` }); return { quedan: p, laminas: l };
}
/* 59.2 */
export function siguiente(xs: number[]): { sale: number[]; laminas: Lamina[] } {
  const p: number[] = [], s: (number | string)[] = xs.map(() => '·'), l: Lamina[] = [], foto = (i: number, r: number, frase: string) => l.push({ html: barras(xs, (k) => (k === i ? 'actual' : k === r ? 'encontrado' : p.includes(k) ? 'aviso' : k < i ? 'fuera' : '')) + pilaDe(p, xs, 'esperan', () => 'aviso') + rotulo('su siguiente mayor') + hilera(s, (k) => (k === r ? 'encontrado' : '')), frase });
  xs.forEach((x, i) => { while (p.length && xs[p.at(-1)!] < x) { const q = p.pop()!; s[q] = x; foto(i, q, `El ${x} es lo que esperaba el ${xs[q]}. Sale de la pila con su respuesta.`); } const t = p.at(-1); p.push(i); foto(i, -1, t === undefined ? `El ${x} se pone a esperar.` : `El ${x} no supera al ${xs[t]}. Se pone a esperar encima.`); });
  const q = [...p]; for (const i of q) s[i] = -1; p.length = 0; l.push({ html: barras(xs, (k) => (q.includes(k) ? 'otro' : '')) + rotulo('su siguiente mayor') + hilera(s, (k) => (q.includes(k) ? 'otro' : '')), frase: `Se acabó. ${q.length === 1 ? 'Al' : 'A los'} que seguía${q.length === 1 ? '' : 'n'} esperando no les llegó ninguno: −1.` }); return { sale: s as number[], laminas: l };
}
/* 59.3 */
export function dias(xs: number[]): { sale: number[]; laminas: Lamina[] } {
  const s = xs.map(() => 0), hecho = new Set<number>([xs.length - 1]), l: Lamina[] = [], foto = (i: number, j: number, e: Estado, frase: string) => l.push({ html: barras(xs, (k) => (k === i ? 'actual' : k === j ? e : k < i ? 'fuera' : '')) + rotulo('días de espera') + hilera(xs.map((_, k) => (hecho.has(k) ? s[k] : '·')), (k) => (k === i && hecho.has(k) ? 'encontrado' : k === j ? 'celeste' : '')), frase });
  foto(xs.length - 1, -1, '', 'De atrás hacia delante. Después del último no hay nada: 0.');
  for (let i = xs.length - 2; i >= 0; i--) { let j = i + 1; while (xs[j] <= xs[i] && s[j]) { foto(i, j, 'otro', `${xs[j]} no supera a ${xs[i]}. ¿Cuál supera a ${xs[j]}? El de ${s[j]} ${s[j] === 1 ? 'día' : 'días'} después: se salta ahí.`); j += s[j]; } hecho.add(i); if (xs[j] > xs[i]) { s[i] = j - i; foto(i, j, 'encontrado', `${xs[j]} supera a ${xs[i]}. ${j - i === 1 ? 'Falta' : 'Faltan'} ${j - i} ${j - i === 1 ? 'día' : 'días'}.`); } else foto(i, j, 'otro', `Detrás de ${xs[j]} no hay nada mayor. Para ${xs[i]}, 0.`); }
  return { sale: s, laminas: l };
}
/* 59.4 */
export function rectangulo(xs: number[]): { mejor: number; laminas: Lamina[] } {
  const p: number[] = []; let m = 0, r: [number, number, number] = [0, 0, 0]; const l: Lamina[] = [], foto = (i: number, c: [number, number, number] | undefined, frase: string) => l.push({ html: barras(xs, (k) => (k === i ? 'actual' : p.includes(k) ? 'celeste' : k < i ? 'fuera' : ''), c) + pilaDe(p, xs) + operacion(`mejor ${m}`), frase });
  for (let i = 0; i <= xs.length; i++) { const h = xs[i] ?? 0; while (p.length && xs[p.at(-1)!] >= h) { const a = xs[p.pop()!], z = p.length ? p.at(-1)! + 1 : 0, s = a * (i - z); if (s > m) { m = s; r = [z, i, a]; } foto(i, [z, i, a], `${i < xs.length ? `Llega ${h}: la de ${a} no puede seguir.` : `Se acabó: sale la de ${a}.`} Su rectángulo: ${a} × ${i - z} = ${s}.`); } p.push(i); if (i < xs.length) foto(i, undefined, `La de ${h} entra. En la pila, de más baja a más alta.`); }
  p.length = 0; l.push({ html: barras(xs, () => '', r) + operacion(`mejor ${m}`), frase: `El más grande tiene ${m} cuadros: ${r[2]} de alto y ${r[1] - r[0]} de ancho.` }); return { mejor: m, laminas: l };
}
/* 59.5 */
export function maximos(xs: number[], k: number): { sale: number[]; laminas: Lamina[] } {
  const c: number[] = [], s: number[] = [], l: Lamina[] = [];
  xs.forEach((x, i) => { const f: number[] = []; while (c.length && xs[c.at(-1)!] <= x) f.push(xs[c.pop()!]); c.push(i); let v = -1; if (c[0] === i - k) v = xs[c.shift()!]; if (i >= k - 1) s.push(xs[c[0]]); l.push({ html: hilera(xs, (j) => (j === c[0] && i >= k - 1 ? 'encontrado' : j === i ? 'actual' : j > i - k && j <= i ? 'celeste' : j < i ? 'fuera' : '')) + pilaDe(c, xs, 'cola', (j) => (j ? '' : 'encontrado')) + rotulo('mayores') + operacion(s.join(' ') || '—'), frase: `Entra ${x}${f.length ? ` y echa por detrás a ${lista(f)}: ya no serán el mayor` : ''}. ${v >= 0 ? `Sale ${v} por delante: quedó fuera de la ventana. ` : ''}${i >= k - 1 ? `El mayor es ${xs[c[0]]}.` : 'La ventana aún no está completa.'}` }); });
  return { sale: s, laminas: l };
}
export const monotonas: Record<string, Dibujo> = {
  'mon-vista': { nombre: 'Quién ve el mar', hace: () => vista([3, 5, 2, 4, 1]).laminas },
  'mon-siguiente': { nombre: 'El siguiente mayor', hace: () => siguiente([2, 1, 5, 3, 4]).laminas },
  'mon-dias': { nombre: 'Esperar un día más cálido', hace: () => dias([20, 18, 19, 23, 21, 24]).laminas },
  'mon-rectangulo': { nombre: 'El rectángulo más grande', hace: () => rectangulo([2, 4, 5, 3, 1, 4]).laminas },
  'mon-cola': { nombre: 'El mayor de cada ventana', etiqueta: 'Ancho', opciones: ['3', '2'], hace: (o) => maximos([4, 2, 1, 5, 3, 2, 1], Number(o)).laminas },
};
