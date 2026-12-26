// Gráficos de la sección 58: sumas de prefijos y diferencias. Cada lámina sale de ejecutar el algoritmo.
import { hilera, operacion, type Estado } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { rejilla, rotulo } from './red.ts';

/* 58.1 */
export function menosUno(xs: number[]): { sale: number[]; laminas: Lamina[] } {
  const s: (number | string)[] = xs.map(() => '·'); let a = 1; const foto = (i: number, lado: 'izq' | 'der' | '', frase: string): Lamina => ({ html: rotulo('números') + hilera(xs, (k) => (k === i ? 'otro' : (lado === 'izq' && k < i) || (lado === 'der' && k > i) ? 'celeste' : '')) + rotulo('resultado') + hilera(s, (k) => (k === i ? 'encontrado' : '')), frase }), l = [foto(-1, '', 'Para cada uno, el producto de todos los demás. Sin dividir.')];
  xs.forEach((x, i) => { s[i] = a; l.push(foto(i, 'izq', i ? `A la izquierda del ${x}: ${xs.slice(0, i).join(' × ')} = ${a}.` : `A la izquierda del ${x} no hay nada: 1.`)); a *= x; }); let d = 1;
  for (let i = xs.length - 1; i >= 0; i--) { const v = s[i] as number; s[i] = v * d; l.push(foto(i, 'der', i === xs.length - 1 ? `Ahora, de vuelta. A la derecha del ${xs[i]} no hay nada: ${v} × 1.` : `A la derecha del ${xs[i]}: ${d}. ${v} × ${d} = ${v * d}.`)); d *= xs[i]; }
  return { sale: s as number[], laminas: l };
}
/* 58.2 */
export function suman(xs: number[], k: number): { total: number; laminas: Lamina[] } {
  const p = [0]; let t = 0; const l: Lamina[] = [], foto = (i: number, com: number[], frase: string) => l.push({ html: rotulo('números') + hilera(xs, (j) => (j === i ? 'actual' : com.length && j >= com[0] && j < i ? 'encontrado' : '')) + rotulo('sumas desde el principio') + hilera(p, (j) => (com.includes(j) ? 'encontrado' : j === p.length - 1 ? 'actual' : ''), (j) => j) + operacion(`encontrados ${t}`), frase });
  foto(-1, [], `Antes de empezar, la suma es 0. Se buscan tramos que sumen ${k}.`);
  xs.forEach((x, i) => { const s = p.at(-1)! + x, c = p.map((v, j) => (v === s - k ? j : -1)).filter((j) => j >= 0); t += c.length; p.push(s); foto(i, c, c.length ? `Suma ${s}. ¿Ha salido ${s} − ${k} = ${s - k}? Sí: desde ahí hasta aquí hay ${k}.` : `Suma ${s}. ¿Ha salido ${s} − ${k} = ${s - k}? No.`); });
  return { total: t, laminas: l };
}
/* 58.3 */
export const TABLA = [[3, 1, 4, 2], [1, 5, 9, 2], [6, 5, 3, 5]];
export function rectangulo(m: number[][], f1: number, c1: number, f2: number, c2: number): { suma: number; laminas: Lamina[] } {
  const S = (f: number, c: number) => { let s = 0; for (let a = 0; a <= f; a++) for (let b = 0; b <= c; b++) s += m[a][b]; return s; }, d = (g: (f: number, c: number) => Estado, o: string, frase: string): Lamina => ({ html: rejilla(m, g, { cab: m[0].map((_, i) => i), lado: m.map((_, i) => i), w: 56, h: 38 }) + operacion(o), frase }), dentro = (f: number, c: number) => f >= f1 && f <= f2 && c >= c1 && c <= c2;
  const a = S(f2, c2), b = S(f1 - 1, c2), e = S(f2, c1 - 1), g = S(f1 - 1, c1 - 1), r = a - b - e + g;
  return { suma: r, laminas: [d((f, c) => (dentro(f, c) ? 'actual' : ''), '¿?', 'Se quiere la suma de este rectángulo.'), d((f, c) => (f <= f2 && c <= c2 ? 'encontrado' : ''), `${a}`, `Se toma todo desde la esquina de arriba: ${a}. Sobra lo de arriba y lo de la izquierda.`), d((f, c) => (f < f1 && c <= c2 ? 'otro' : f <= f2 && c <= c2 ? 'encontrado' : ''), `${a} − ${b}`, `Se quita lo de arriba: ${b}.`), d((f, c) => (c < c1 && f <= f2 ? 'otro' : f < f1 && c <= c2 ? 'fuera' : dentro(f, c) ? 'encontrado' : ''), `${a} − ${b} − ${e}`, `Se quita lo de la izquierda: ${e}. La esquina se ha quitado dos veces.`), d((f, c) => (f < f1 && c < c1 ? 'aviso' : dentro(f, c) ? 'actual' : ''), `${a} − ${b} − ${e} + ${g} = ${r}`, `Se devuelve la esquina, ${g}. Quedan ${r}.`)] };
}
/* 58.4 */
export type Cambio = [number, number, number];
export function diferencias(n: number, cs: Cambio[]): { sale: number[]; laminas: Lamina[] } {
  const d = Array<number>(n + 1).fill(0), con = (x: number) => (x > 0 ? `+${x}` : `−${-x}`), l: Lamina[] = [{ html: rotulo('diferencias') + hilera(d), frase: `Todo en cero. Hay un hueco de más al final, el ${n}.` }];
  for (const [a, b, x] of cs) { d[a] += x; d[b + 1] -= x; l.push({ html: rotulo('diferencias') + hilera(d, (i) => (i === a ? 'encontrado' : i === b + 1 ? 'otro' : i > a && i <= b ? 'celeste' : ''), (i) => i, (i) => (i === a ? con(x) : i === b + 1 ? con(-x) : '')), frase: `${con(x)} del ${a} al ${b}: se apunta ${con(x)} en el ${a} y ${con(-x)} en el ${b + 1}. Dos toques.` }); }
  const s: (number | string)[] = Array(n).fill('·'); let t = 0; for (let i = 0; i < n; i++) { t += d[i]; s[i] = t; l.push({ html: rotulo('diferencias') + hilera(d, (k) => (k === i ? 'actual' : k < i ? 'fuera' : '')) + rotulo('resultado') + hilera(s, (k) => (k === i ? 'encontrado' : '')), frase: `Se acumula: ${i ? `${t - d[i]} ${d[i] < 0 ? '−' : '+'} ${Math.abs(d[i])} = ` : ''}${t}.` }); }
  return { sale: s as number[], laminas: l };
}
/* 58.5 */
export function balance(xs: number[]): { mejor: number; laminas: Lamina[] } {
  const pr = new Map([[0, -1]]); let b = 0, m = 0, de: [number, number] = [0, -1]; const bs: number[] = [], l: Lamina[] = [], foto = (i: number, a: number, frase: string) => l.push({ html: rotulo('bits') + hilera(xs, (k) => (k > a && k <= i && a > -2 ? 'encontrado' : k === i ? 'actual' : '')) + rotulo('balance hasta aquí') + hilera(xs.map((_, k) => bs[k] ?? '·'), (k) => (k === i ? 'actual' : k === a ? 'aviso' : '')) + operacion(`mejor ${m}`), frase });
  foto(-1, -2, 'Un 1 suma y un 0 resta. Si el balance se repite, entre medias hay tantos de unos como de otros.');
  xs.forEach((x, i) => { b += x ? 1 : -1; bs.push(b); const a = pr.get(b); if (a === undefined) { pr.set(b, i); foto(i, -2, `Balance ${b}: es la primera vez. Se apunta su posición, ${i}.`); return; } if (i - a > m) { m = i - a; de = [a + 1, i]; } foto(i, a, `Balance ${b}: ya salió ${a < 0 ? 'antes de empezar' : `en la ${a}`}. Desde entonces, ${i - a} equilibrados.`); });
  l.push({ html: hilera(xs, (k) => (k >= de[0] && k <= de[1] ? 'encontrado' : '')) + operacion(`mejor ${m}`), frase: `El más largo mide ${m}.` }); return { mejor: m, laminas: l };
}
const CAMBIOS: Cambio[] = [[1, 3, 2], [2, 5, 3], [0, 1, -1]];
export const prefijos: Record<string, Dibujo> = {
  'pre-producto': { nombre: 'Todos menos uno', hace: () => menosUno([2, 3, 4, 5]).laminas },
  'pre-suman': { nombre: 'Tramos que suman k', etiqueta: 'k', opciones: ['4', '5'], hace: (o) => suman([2, 3, -1, 4, 1, -2], Number(o)).laminas },
  'pre-matriz': { nombre: 'Un rectángulo en cuatro cuentas', hace: () => rectangulo(TABLA, 1, 1, 2, 2).laminas },
  'pre-diferencias': { nombre: 'Tres cambios, seis casillas', hace: () => diferencias(6, CAMBIOS).laminas },
  'pre-balance': { nombre: 'Tantos ceros como unos', hace: () => balance([1, 0, 1, 1, 1, 0, 0]).laminas },
};
