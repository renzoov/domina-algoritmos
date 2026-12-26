// Gráficos de la sección 68: geometría computacional. Todo se dibuja con las mismas cuentas que hace el algoritmo.
import { operacion } from './arboles.ts';
import { AMARILLO, CELESTE, FUCSIA, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { GRIS, lista } from './red.ts';

export type P = [number, number];
const VERDE = '#00e676', U = 34;
export const cruz = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
/** Un trozo de plano: x de 0 a ancho, y de 0 a alto, con la y hacia arriba */
export const plano = (W: number, H: number, dentro: (X: (x: number) => number, Y: (y: number) => number) => string) => {
  const X = (x: number) => 28 + x * U, Y = (y: number) => 14 + (H - y) * U; let g = '';
  for (let x = 0; x <= W; x++) g += `<path d="M${X(x)} ${Y(0)}V${Y(H)}" stroke="#241833"/><text x="${X(x)}" y="${Y(0) + 17}" font-size="11" fill="${GRIS}">${x}</text>`;
  for (let y = 0; y <= H; y++) g += `<path d="M${X(0)} ${Y(y)}H${X(W)}" stroke="#241833"/><text x="12" y="${Y(y) + 4}" font-size="11" fill="${GRIS}">${y}</text>`;
  return svg(`0 0 ${56 + W * U} ${38 + H * U}`, g + dentro(X, Y), 'mapa');
};
export type F = (n: number) => number;
export const seg = (X: F, Y: F, a: P, b: P, c: string, w = 3, raya = '') => `<path d="M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}" stroke="${c}" stroke-width="${w}" fill="none"${raya ? ` stroke-dasharray="${raya}"` : ''}/>`;
export const pto = (X: F, Y: F, p: P, c: string, t = '', r = 7) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${r}" fill="${c}" stroke="#0b0712" stroke-width="2"/>${t ? `<text x="${X(p[0]) + 13}" y="${Y(p[1]) - 9}" font-size="14" fill="#fff" stroke="#0b0712" stroke-width="4" style="paint-order:stroke">${t}</text>` : ''}`;

/* 68.1 */
const TERCEROS: Record<string, [P, P, P]> = { 'A la izquierda': [[0, 0], [4, 1], [5, 4]], 'A la derecha': [[0, 0], [4, 1], [6, 0]], 'Recto': [[0, 0], [2, 1], [6, 3]] };
export function giro(o: string): { z: number; laminas: Lamina[] } {
  const [a, b, c] = TERCEROS[o], u: P = [b[0] - a[0], b[1] - a[1]], v: P = [c[0] - a[0], c[1] - a[1]], z = cruz(a, b, c), col = z > 0 ? LIMA : z < 0 ? FUCSIA : AMARILLO;
  const d = (n: number) => plano(7, 4, (X, Y) => (n > 2 ? `<path d="M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}L${X(c[0])} ${Y(c[1])}Z" fill="${col}" opacity=".25"/>` : '') + seg(X, Y, a, b, CELESTE, 4) + (n > 0 ? seg(X, Y, a, c, VIOLETA, 3, '6 4') : '') + (n > 2 ? seg(X, Y, b, c, col, 4) : '') + pto(X, Y, a, CELESTE, 'a') + pto(X, Y, b, CELESTE, 'b') + pto(X, Y, c, n > 2 ? col : '#fff', 'c'));
  return { z, laminas: [{ html: d(0), frase: `Vas de a hasta b. Desde ahí, ¿hacia dónde hay que girar para ir a c?` }, { html: d(1) + operacion(`ab = (${u}) · ac = (${v})`), frase: 'Dos vectores que salen de a: uno hasta b y otro hasta c. Se restan las coordenadas.' }, { html: d(2) + operacion(`${u[0]} × ${v[1]} − ${u[1]} × ${v[0]} = ${z}`), frase: 'El producto cruzado: la x de uno por la y del otro, menos al revés.' }, { html: d(3) + operacion(`${z}`), frase: z > 0 ? 'Positivo: c queda a la izquierda. Sin ángulos ni decimales.' : z < 0 ? 'Negativo: c queda a la derecha.' : 'Cero: los tres están en la misma recta. El triángulo no tiene área.' }] };
}
/* 68.2 */
const PARES: Record<string, [P, P, P, P]> = { 'En cruz': [[0, 0], [6, 4], [1, 4], [5, 0]], 'Separados': [[0, 0], [2, 4], [3, 0], [6, 1]], 'En una punta': [[0, 0], [4, 2], [4, 2], [6, 0]] };
export function cruce(o: string): { si: boolean; laminas: Lamina[] } {
  const [a, b, c, d] = PARES[o], n = (z: number) => (z > 0 ? 'izquierda' : z < 0 ? 'derecha' : 'encima'), l1 = cruz(a, b, c), l2 = cruz(a, b, d), l3 = cruz(c, d, a), l4 = cruz(c, d, b), s = Math.sign, en = (p: P, q: P, r: P) => Math.min(p[0], q[0]) <= r[0] && r[0] <= Math.max(p[0], q[0]) && Math.min(p[1], q[1]) <= r[1] && r[1] <= Math.max(p[1], q[1]);
  const uno = s(l1) !== s(l2), dos = s(l3) !== s(l4), si = (uno && dos) || (!l1 && en(a, b, c)) || (!l2 && en(a, b, d)) || (!l3 && en(c, d, a)) || (!l4 && en(c, d, b)), larga = (p: P, q: P): [P, P] => { const v: P = [q[0] - p[0], q[1] - p[1]]; return [[p[0] - v[0] * 0.25, p[1] - v[1] * 0.25], [q[0] + v[0] * 0.25, q[1] + v[1] * 0.25]]; };
  const dib = (k: number) => plano(7, 4, (X, Y) => (k === 1 ? seg(X, Y, ...larga(a, b), CELESTE, 1.5, '4 4') : k === 2 ? seg(X, Y, ...larga(c, d), FUCSIA, 1.5, '4 4') : '') + seg(X, Y, a, b, CELESTE, 4) + seg(X, Y, c, d, FUCSIA, 4) + pto(X, Y, a, CELESTE, 'a') + pto(X, Y, b, CELESTE, b[0] === c[0] ? '' : 'b') + pto(X, Y, c, FUCSIA, b[0] === c[0] ? 'b y c' : 'c') + pto(X, Y, d, FUCSIA, 'd'));
  return { si, laminas: [{ html: dib(0), frase: '¿Se cruzan? A simple vista es fácil. Para el código, son cuatro preguntas de «¿a qué lado?».' }, { html: dib(1), frase: `Desde la recta ab: c está a la ${n(l1)} y d a la ${n(l2)}. ${uno ? 'Lados distintos: la recta ab los separa.' : 'Mismo lado: el segmento cd entero queda fuera.'}`.replace('a la encima', 'encima') }, { html: dib(2), frase: `Desde la recta cd: a está a la ${n(l3)} y b a la ${n(l4)}. ${dos ? 'Lados distintos.' : 'Mismo lado.'}`.replace('a la encima', 'encima') }, { html: dib(3) + operacion(si ? 'se tocan' : 'no se tocan'), frase: uno && dos ? 'Cada uno separa las puntas del otro: se tocan.' : si ? 'Una punta cae justo encima del otro segmento: se tocan.' : 'Basta con que una de las dos rectas no separe para saber que no.' }] };
}
/* 68.3 */
export const ARBOLES: P[] = [[0, 1], [1, 4], [2, 0], [2, 2], [4, 2], [5, 4], [6, 1]];
export function envolvente(ps0: P[]): { sale: P[]; laminas: Lamina[] } {
  const ps = [...ps0].sort((a, b) => a[0] - b[0] || a[1] - b[1]), l: Lamina[] = [], hechas: P[][] = [];
  const foto = (frase: string, m: P[], ahora?: P, fuera?: P) => l.push({ html: plano(7, 4, (X, Y) => hechas.map((h) => h.slice(1).map((p, i) => seg(X, Y, h[i], p, VERDE, 4)).join('')).join('') + m.slice(1).map((p, i) => seg(X, Y, m[i], p, LIMA, 4)).join('') + (fuera ? seg(X, Y, m.at(-1)!, fuera, FUCSIA, 2, '5 4') + (ahora ? seg(X, Y, fuera, ahora, FUCSIA, 2, '5 4') : '') : '') + ps.map((p) => pto(X, Y, p, p === fuera ? FUCSIA : p === ahora ? AMARILLO : m.includes(p) ? LIMA : hechas.some((h) => h.includes(p)) ? VERDE : '#fff')).join('')), frase });
  foto('Siete árboles. ¿Por dónde va la valla más corta? Primero se ordenan de izquierda a derecha.', []);
  const media = (o: P[], cual: string) => { const m: P[] = []; for (const p of o) { while (m.length > 1 && cruz(m.at(-2)!, m.at(-1)!, p) <= 0) { const f = m.pop()!; foto(`Para llegar a (${p}) no se gira a la izquierda en (${f}): se queda hacia dentro. Fuera.`, m, p, f); } m.push(p); foto(m.length === 1 ? `La mitad de ${cual} empieza en (${p}).` : `Se añade (${p}).`, m, p); } hechas.push(m); return m.slice(0, -1); };
  const sale = [...media(ps, 'abajo'), ...media([...ps].reverse(), 'arriba')]; foto(`La valla tiene ${sale.length} esquinas: ${lista(sale.map((p) => `(${p})`))}.`, []); return { sale, laminas: l };
}
/* 68.4 */
export const HERRADURA: P[] = [[0, 0], [6, 0], [6, 4], [4, 4], [4, 1], [2, 1], [2, 4], [0, 4]];
export function rayo(f: P[], p: P): { si: boolean; laminas: Lamina[] } {
  const cortes: number[] = []; f.forEach((b, i) => { const a = f.at(i - 1)!; if (a[1] > p[1] !== b[1] > p[1]) { const x = a[0] + ((p[1] - a[1]) * (b[0] - a[0])) / (b[1] - a[1]); if (p[0] < x) cortes.push(x); } }); cortes.sort((a, b) => a - b);
  const dib = (n: number, fin = false) => plano(8, 4, (X, Y) => `<path d="M${f.map((q) => `${X(q[0])} ${Y(q[1])}`).join('L')}Z" fill="${VIOLETA}" fill-opacity=".2" stroke="${VIOLETA}" stroke-width="3"/>` + (n >= 0 ? seg(X, Y, p, [n < cortes.length ? cortes[n] : 8, p[1]], AMARILLO, 2, '6 4') : '') + cortes.slice(0, n + (fin ? 0 : 1)).map((x) => pto(X, Y, [x, p[1]], AMARILLO, '', 6)).join('') + pto(X, Y, p, fin ? (cortes.length % 2 ? VERDE : FUCSIA) : '#fff')), l: Lamina[] = [{ html: dib(-1), frase: '¿Está el punto dentro de la figura? Sal andando en línea recta hacia la derecha.' }];
  cortes.forEach((x, i) => l.push({ html: dib(i) + operacion(`cruces ${i + 1}`), frase: `Se cruza un borde en x = ${x}. Ahora se está ${i % 2 === cortes.length % 2 ? 'dentro' : 'fuera'}.`.replace(/Ahora se está \w+\./, (i + 1) % 2 === cortes.length % 2 ? 'Después, se está fuera.' : 'Después, se está dentro.') })); const si = cortes.length % 2 === 1;
  l.push({ html: dib(cortes.length, true) + operacion(`${cortes.length} · ${si ? 'impar' : 'par'}`), frase: si ? `${cortes.length} ${cortes.length === 1 ? 'cruce' : 'cruces'}, impar: estaba dentro.` : `${cortes.length} cruces, par: estaba fuera. Cada vez que entró, volvió a salir.` }); return { si, laminas: l };
}
/* 68.5 */
export const PARCELA: P[] = [[1, 0], [6, 1], [4, 4], [2, 4]];
export function area(f: P[]): { area: number; laminas: Lamina[] } {
  const l: Lamina[] = [], O: P = [0, 0]; let s = 0; const dib = (i: number) => plano(7, 4, (X, Y) => `<path d="M${f.map((q) => `${X(q[0])} ${Y(q[1])}`).join('L')}Z" fill="${VIOLETA}" fill-opacity="${i > f.length ? 0.5 : 0.15}" stroke="${VIOLETA}" stroke-width="3"/>` + (i >= 0 && i < f.length ? (() => { const a = f[i], b = f[(i + 1) % f.length], z = a[0] * b[1] - a[1] * b[0]; return `<path d="M${X(0)} ${Y(0)}L${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}Z" fill="${z < 0 ? FUCSIA : LIMA}" fill-opacity=".45"/>${seg(X, Y, a, b, z < 0 ? FUCSIA : LIMA, 4)}`; })() : '') + f.map((p) => pto(X, Y, p, '#fff')).join('') + pto(X, Y, O, AMARILLO)); l.push({ html: dib(-1), frase: 'De cada lado sale un triángulo con el origen, el punto amarillo.' });
  f.forEach((a, i) => { const b = f[(i + 1) % f.length], z = a[0] * b[1] - a[1] * b[0]; s += z; l.push({ html: dib(i) + operacion(`suma ${s}`), frase: `De (${a}) a (${b}): ${a[0]} × ${b[1]} − ${a[1]} × ${b[0]} = ${z}.${z < 0 ? ' Negativo: quita lo que sobraba fuera de la figura.' : z === 0 ? ' No aporta nada.' : ''}` }); }); l.push({ html: dib(f.length + 1) + operacion(`área ${Math.abs(s) / 2}`), frase: `La suma es el doble del área: ${Math.abs(s)} ÷ 2 = ${Math.abs(s) / 2}.` }); return { area: Math.abs(s) / 2, laminas: l };
}
/* 68.6 */
export const FAROS: P[] = [[1, 1], [8, 4], [2, 4], [7, 1], [4, 3], [5, 2], [9, 0]];
export function rejillas(ps: P[]): { d: number; laminas: Lamina[] } {
  let mejor = Infinity, par: [P, P] | null = null; const l: Lamina[] = [], dib = (n: number, hoy = -1, cerca = false) => plano(9, 4, (X, Y) => { const s = Math.sqrt(mejor); let g = ''; if (Number.isFinite(mejor)) { for (let v = 0; v <= 9.001; v += s) g += seg(X, Y, [v, 0], [v, 4], '#5b3a8a', 1.5); for (let v = 0; v <= 4.001; v += s) g += seg(X, Y, [0, v], [9, v], '#5b3a8a', 1.5); if (cerca) { const c = ps[hoy].map((v) => Math.floor(v / s)), x0 = Math.max(0, (c[0] - 1) * s), x1 = Math.min(9, (c[0] + 2) * s), y0 = Math.max(0, (c[1] - 1) * s), y1 = Math.min(4, (c[1] + 2) * s); g += `<rect x="${X(x0)}" y="${Y(y1)}" width="${(x1 - x0) * U}" height="${(y1 - y0) * U}" fill="${AMARILLO}" opacity=".18"/>`; } } return g + (par ? seg(X, Y, par[0], par[1], VERDE, 3) : '') + ps.map((p, i) => pto(X, Y, p, i === hoy ? LIMA : i < n ? CELESTE : '#3a2b4d')).join(''); });
  l.push({ html: dib(0), frase: 'Los puntos llegan de uno en uno. Se guarda la mejor distancia vista.' }); ps.forEach((p, i) => { if (!i) return; let d = mejor, q: P | null = null; const s = Math.sqrt(mejor), cas = (r: P) => (Number.isFinite(mejor) ? r.map((v) => Math.floor(v / s)) : [0, 0]), c = cas(p), cand = ps.slice(0, i).filter((r) => { const k = cas(r); return Math.abs(k[0] - c[0]) < 2 && Math.abs(k[1] - c[1]) < 2; }); for (const r of cand) { const e = (r[0] - p[0]) ** 2 + (r[1] - p[1]) ** 2; if (e < d) { d = e; q = r; } } const antes = mejor; if (q && antes < Infinity) l.push({ html: dib(i, i, true), frase: `Llega (${p}). En sus casillas de alrededor hay ${cand.length}: ${lista(cand.map((r) => `(${r})`))}.` }); if (q) { mejor = d; par = [p, q]; l.push({ html: dib(i + 1, i), frase: `Está a √${d} de (${q})${antes < Infinity ? `, mejor que √${antes}. La rejilla se hace de nuevo, más fina` : '. Se hace una rejilla con ese lado'}.` }); } else l.push({ html: dib(i, i, true), frase: `Llega (${p}). ${cand.length ? `Se compara solo con ${lista(cand.map((r) => `(${r})`))}, y no mejora.` : 'No hay nadie en sus casillas de alrededor: imposible que mejore.'}` }); });
  l.push({ html: dib(ps.length) + operacion(`√${mejor}`), frase: `Los más cercanos: (${par![0]}) y (${par![1]}), a √${mejor}.` }); return { d: mejor, laminas: l };
}
export const geometria: Record<string, Dibujo> = {
  'geo-giro': { nombre: '¿Hacia dónde se gira?', etiqueta: 'El punto c', opciones: Object.keys(TERCEROS), hace: (o) => giro(o).laminas },
  'geo-cruce': { nombre: '¿Se cruzan?', etiqueta: 'Segmentos', opciones: Object.keys(PARES), hace: (o) => cruce(o).laminas },
  'geo-envolvente': { nombre: 'La valla más corta', hace: () => envolvente(ARBOLES).laminas },
  'geo-dentro': { nombre: '¿Dentro o fuera?', etiqueta: 'El punto', opciones: ['En el brazo izquierdo', 'En el hueco'], hace: (o) => rayo(HERRADURA, o === 'En el hueco' ? [3, 3] : [1, 3]).laminas },
  'geo-area': { nombre: 'El área con triángulos', hace: () => area(PARCELA).laminas },
  'geo-par': { nombre: 'Una rejilla que se afina', hace: () => rejillas(FAROS).laminas },
};
