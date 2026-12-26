// Gráficos de la sección 70: problemas difíciles. Todo se calcula con el mismo algoritmo que cuenta la lección.
import { arbol, hilera, operacion, type T } from './arboles.ts';
import { AMARILLO, CELESTE, FUCSIA, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import { plano, pto, seg, type P } from './geometria.ts';
import type { Dibujo } from './lineales.ts';
import { GRIS, lista, red, rejilla, rotulo, type Red } from './red.ts';

const VERDE = '#00e676', fila = (n: string, xs: (string | number)[], e: Parameters<typeof hilera>[1] = () => '') => rotulo(n) + hilera(xs, e, () => '');

/* 70.1 */
export const tarda = (s: number): string => { const r = (n: number) => (n >= 1e6 ? 'muchísimos' : n >= 100 ? String(Math.round(n / 10 ** (Math.floor(Math.log10(n)) - 1)) * 10 ** (Math.floor(Math.log10(n)) - 1)) : n >= 10 ? n.toFixed(0) : n.toFixed(1).replace('.', ',')); return s < 1e-3 ? 'un instante' : s < 1 ? `${r(s * 1000)} milésimas` : s < 60 ? `${r(s)} segundos` : s < 3600 ? `${r(s / 60)} minutos` : s < 86400 ? `${r(s / 3600)} horas` : s < 31557600 ? `${r(s / 86400)} días` : `${r(s / 31557600)} años`; };
const fact = (n: number): number => (n < 2 ? 1 : n * fact(n - 1));
const COSTES: [string, (n: number) => number][] = [['n²', (n) => n * n], ['n³', (n) => n ** 3], ['2ⁿ', (n) => 2 ** n], ['n!', fact]];
function crece(): Lamina[] {
  return [10, 15, 20, 30, 40, 50, 60].map((n) => ({ html: svg('0 0 430 190', COSTES.map(([t, f], i) => { const s = f(n) / 1e9, w = Math.min(230, Math.max(4, (Math.log10(f(n)) / 20) * 230)), c = s < 1 ? VERDE : s < 86400 ? AMARILLO : FUCSIA; return `<text x="26" y="${32 + i * 44}" font-size="17" fill="#fff">${t}</text><rect x="54" y="${18 + i * 44}" width="${w}" height="28" fill="${c}"/><text x="${60 + w}" y="${32 + i * 44}" font-size="14" fill="${c}" style="text-anchor:start">${tarda(s)}</text>`; }).join(''), 'mapa') + operacion(`n = ${n}`), frase: n === 10 ? 'Mil millones de pasos por segundo. Con 10 datos, todo es rápido.' : n === 15 ? 'El factorial ya se nota.' : n === 20 ? 'Con 20, el factorial se va a años.' : n === 40 ? 'Con 40, ahora le toca a 2ⁿ. Los dos de arriba ni se mueven.' : n === 60 ? 'Con 60: arriba, un instante; abajo, más que cualquier paciencia. Entre las dos parejas hay un abismo.' : `Con ${n} datos.` }));
}
/* 70.2 */
export const NUM = [14, 23, 8, 31, 17, 42, 5, 29];
export function verifica(): { grupo: number[]; probados: number; laminas: Lamina[] } {
  const l: Lamina[] = [{ html: hilera(NUM) + operacion('objetivo 130'), frase: 'Ocho números. ¿Hay unos cuantos que sumen 130 justos?' }], ver = [1, 2, 3, 100, 200, 235]; let grupo: number[] = [], probados = 0;
  for (let m = 0; m < 256; m++) { const g = NUM.map((_, i) => i).filter((i) => (m >> i) & 1), s = g.reduce((a, i) => a + NUM[i], 0); if (ver.includes(m + 1)) l.push({ html: hilera(NUM, (i) => (g.includes(i) ? (s === 130 ? 'encontrado' : 'actual') : '')) + operacion(`grupo ${m + 1} de 256 · suma ${s}`), frase: s === 130 ? 'En el intento 235, por fin.' : m === 3 || m === 99 ? 'Y así, uno tras otro…' : `Suma ${s}. No es.` }); if (s === 130) { grupo = g; probados = m + 1; break; } }
  l.push({ html: hilera(NUM, (i) => (grupo.includes(i) ? 'encontrado' : 'fuera')) + operacion(`${grupo.map((i) => NUM[i]).join(' + ')} = 130`), frase: 'Ahora te lo enseñan ya hecho. Comprobarlo son cuatro sumas. Esa diferencia es toda la sección.' }); return { grupo: grupo.map((i) => NUM[i]), probados, laminas: l };
}
/* 70.3 */
const FORM = [[1, 2], [-1, 3], [-3, 4], [-2, 4], [-1, -4]], LET = 'ABCD', di = (x: number) => (x > 0 ? LET[x - 1] : `no ${LET[-x - 1]}`);
export function sat(): { sale: number[]; laminas: Lamina[] } {
  const l: Lamina[] = [], g = (v: number[] | null) => fila('Quién viene', [...LET], (i) => (v ? (v[i] ? 'encontrado' : 'fuera') : '')) + rotulo('Condiciones') + rejilla(FORM.map((c) => [c.map(di).join(' o ')]), (f) => (!v ? '' : FORM[f].some((x) => v[Math.abs(x) - 1] === +(x > 0)) ? 'encontrado' : 'aviso'), { w: 180, h: 30 });
  l.push({ html: g(null), frase: 'Cuatro invitados y cinco condiciones. ¿Se puede cumplir todo a la vez?' }); let sale: number[] = [];
  for (let m = 0; m < 16; m++) { const v = [0, 1, 2, 3].map((i) => (m >> i) & 1), mal = FORM.filter((c) => !c.some((x) => v[Math.abs(x) - 1] === +(x > 0))).length; if (m < 4 || m > 8) { const q = v.flatMap((x, i) => (x ? [LET[i]] : [])); l.push({ html: g(v) + operacion(`prueba ${m + 1} de 16`), frase: `${q.length ? `${q.length > 1 ? 'Vienen' : 'Viene'} ${lista(q)}` : 'No viene nadie'}. ${mal ? `${mal === 1 ? 'Falla una condición' : `Fallan ${mal} condiciones`}.` : 'Se cumplen todas.'}` }); } if (!mal) { sale = v; break; } }
  return { sale, laminas: l };
}
/* 70.4 */
const AMI: [number, number][] = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]];
const reves = (n: number, a: [number, number][]) => { const r: [number, number][] = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!a.some(([x, y]) => x === i && y === j)) r.push([i, j]); return r; };
export const juntos = (n: number, a: [number, number][], k: number) => { for (let m = 0; m < 2 ** n; m++) { const g = Array.from({ length: n }, (_, i) => i).filter((i) => (m >> i) & 1); if (g.length === k && g.every((x) => g.every((y) => x >= y || a.some(([p, q]) => p === x && q === y)))) return g; } return null; };
export function reduccion(): { grupo: number[]; laminas: Lamina[] } {
  const de = (a: [number, number][]): Red => ({ n: { 0: [120, 34], 1: [50, 104], 2: [310, 34], 3: [120, 174], 4: [380, 104], 5: [310, 174] }, a: a.map(([x, y]) => [String(x), String(y)]) }), o = reves(6, AMI), k = juntos(6, o, 2)!, on = k.map(String);
  return { grupo: k, laminas: [{ html: red(de(AMI)), frase: 'Seis personas. Una línea une a quienes se conocen. ¿Quiénes NO se conocen entre sí? Quieres dos o más.' }, { html: red(de(AMI)) + operacion('sé buscar: todos se conocen'), frase: 'No tienes programa para eso. Pero sí uno que busca grupos en los que todos se conocen.' }, { html: red(de(o), { a: () => CELESTE }) + operacion('el dibujo al revés'), frase: 'Truco: borra las líneas y pon las que faltaban. Ahora una línea quiere decir «no se conocen».' }, { html: red(de(o), { e: (i) => (on.includes(i) ? 'encontrado' : ''), a: (i) => (o[i].every((x) => k.includes(x)) ? LIMA : GRIS) }), frase: `El programa de siempre encuentra un grupo con todas las líneas: ${lista(k)}.` }, { html: red(de(AMI), { e: (i) => (on.includes(i) ? 'encontrado' : '') }), frase: `En el dibujo original, ${lista(k)} no se conocen. No has resuelto el problema: lo has traducido.` }] };
}
/* 70.5 y 70.7 */
export const CALLES: [string, string][] = [['0', '1'], ['0', '2'], ['0', '3'], ['3', '4'], ['3', '5'], ['5', '6']];
const PLAZA: Red = { n: { 0: [120, 90], 1: [40, 34], 2: [40, 146], 3: [215, 90], 4: [215, 24], 5: [310, 90], 6: [390, 34] }, a: CALLES };
export function camaras(): { puestas: string[]; laminas: Lamina[] } {
  const s = new Set<string>(), l: Lamina[] = [], f = (frase: string, i = -1) => l.push({ html: red(PLAZA, { e: (id) => (s.has(id) ? (i >= 0 && CALLES[i].includes(id) ? 'actual' : 'celeste') : ''), a: (k) => (k === i ? LIMA : CALLES[k].some((x) => s.has(x)) ? CELESTE : '') }) + operacion(`${s.size} cámaras`), frase }); f('Una cámara en un cruce vigila todas las calles que salen de él. ¿Con cuántas se vigila todo?');
  CALLES.forEach(([a, b], i) => { if (!s.has(a) && !s.has(b)) { s.add(a).add(b); f(`La calle ${a}-${b} no la vigila nadie. Cámara en las dos puntas.`, i); } }); f('Todo vigilado, con 6 cámaras. Las tres calles elegidas no se tocan: cualquier solución necesita una cámara en cada una. O sea, 3 como mínimo.'); return { puestas: [...s].sort(), laminas: l };
}
export function bastan(k: number, calles = CALLES): string[] | null { if (!calles.length) return []; if (!k) return null; for (const x of calles[0]) { const r = bastan(k - 1, calles.filter((c) => !c.includes(x))); if (r) return [x, ...r]; } return null; }
function mejores(): Lamina[] { const s = bastan(3)!; return [0, 1, 2, 3].map((n) => { const t = s.slice(0, n); return { html: red(PLAZA, { e: (id) => (id === t.at(-1) ? 'actual' : t.includes(id) ? 'encontrado' : ''), a: (i) => (CALLES[i].some((x) => t.includes(x)) ? VERDE : '') }) + operacion(`${n} ${n === 1 ? 'cámara' : 'cámaras'}`), frase: n ? `Cámara en ${t.at(-1)}.${n === 3 ? ' Con 3 basta. La forma rápida puso 6: justo el doble, que es lo peor que puede pasarle.' : ''}` : 'La mejor solución. Para encontrarla hay que ir probando.' }; }); }
export function decide(k: number): { si: boolean; laminas: Lamina[] } {
  const hechos: { id: string; padre: string | null; v: string; e: 'actual' | 'encontrado' | 'aviso' | 'celeste' }[] = [{ id: 'r', padre: null, v: '·', e: 'actual' }], l: Lamina[] = [], monta = (id: string): T => { const h = hechos.filter((x) => x.padre === id); return { v: hechos.find((x) => x.id === id)!.v, id, ...(h.length ? { h: h.map((x) => monta(x.id)) } : {}) }; };
  const foto = (frase: string) => l.push({ html: arbol(monta('r'), { e: (v) => hechos.find((x) => x.id === v)?.e ?? '' }), frase }); foto(`¿Bastan ${k} cámaras? La primera calle, 0-1, necesita una: o en 0, o en 1.`);
  const va = (id: string, cs: [string, string][], q: number, por: string[]): boolean => { const yo = hechos.find((x) => x.id === id)!; if (!cs.length) { yo.e = 'encontrado'; foto(`Con ${lista(por)} está todo vigilado. ¡Bastan!`); return true; } if (!q) { yo.e = 'aviso'; foto(`Con ${lista(por)} queda sin vigilar ${cs[0].join('-')}, y no hay más cámaras. Atrás.`); return false; } for (const x of cs[0]) { const h = `${id}/${x}`; yo.e = 'celeste'; hechos.push({ id: h, padre: id, v: x, e: 'actual' }); if (q > 1) foto(`Cámara en ${x}: cubre ${cs.filter((c) => c.includes(x)).length === 1 ? 'una calle' : `${cs.filter((c) => c.includes(x)).length} calles`} más. ${q === 2 ? 'Queda 1' : `Quedan ${q - 1}`} por poner.`); if (va(h, cs.filter((c) => !c.includes(x)), q - 1, [...por, x])) return true; } yo.e = 'aviso'; return false; };
  const si = va('r', CALLES, k, []); if (!si) { foto(`Todas las ramas fallan: con ${k} no se puede. Ha bastado mirar ${2 ** k} finales, no todos los grupos de cruces.`); } return { si, laminas: l };
}
/* 70.6 */
export const PARADAS: P[] = [[4, 4], [9, 3], [5, 1], [0, 2], [3, 1], [6, 2], [6, 1], [5, 0]];
const tr = (p: P, q: P) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]); export const largo = (r: P[]) => r.reduce((s, p, i) => s + tr(r.at(i - 1)!, p), 0);
export function dosopt(): { antes: number; luego: number; laminas: Lamina[] } {
  const l: Lamina[] = [], foto = (r: P[], frase: string, cierra = false, a = -1, b = -1) => l.push({ html: plano(9, 4, (X, Y) => r.slice(1).map((p, i) => seg(X, Y, r[i], p, i + 1 > a && i + 1 <= b ? LIMA : VIOLETA, 3.5)).join('') + (cierra ? seg(X, Y, r.at(-1)!, r[0], VIOLETA, 3.5) : '') + PARADAS.map((p, i) => pto(X, Y, p, i === 0 ? AMARILLO : r.includes(p) ? CELESTE : '#fff')).join('')) + (cierra ? operacion(`mide ${largo(r)}`) : ''), frase });
  let r = [PARADAS[0]]; const q = PARADAS.slice(1); foto(r, 'Hay que pasar por todas y volver al punto amarillo. Primera idea: ir siempre a la más cercana.'); while (q.length) { const d = q.map((p) => tr(r.at(-1)!, p)); r.push(...q.splice(d.indexOf(Math.min(...d)), 1)); if (r.length === 4 || r.length === 7) foto(r, r.length === 7 ? 'Al principio va bien. Pero ha dejado una lejos, y ahora hay que ir a buscarla.' : 'La más cercana, y la más cercana…'); }
  const antes = largo(r); foto(r, `La vuelta mide ${antes}. El final sale caro.`, true); for (let s = true; s;) { s = false; for (let i = 1; i < r.length - 1; i++) for (let j = i + 1; j < r.length; j++) { const o = [...r.slice(0, i), ...r.slice(i, j + 1).reverse(), ...r.slice(j + 1)]; if (largo(o) < largo(r)) { r = o; s = true; foto(r, `Se le da la vuelta al trozo verde. Baja a ${largo(r)}.`, true, i, j); } } }
  foto(r, `Ningún otro cambio ayuda: ${largo(r)}. Aquí es la mejor posible, pero el método no lo sabe.`, true); return { antes, luego: largo(r), laminas: l };
}
export const duros: Record<string, Dibujo> = {
  'dur-crece': { nombre: 'Dos mundos', hace: () => crece() },
  'dur-verifica': { nombre: 'Buscar y comprobar', hace: () => verifica().laminas },
  'dur-sat': { nombre: 'Cinco condiciones a la vez', hace: () => sat().laminas },
  'dur-reduccion': { nombre: 'Un problema disfrazado de otro', hace: () => reduccion().laminas },
  'dur-camaras': { nombre: 'Cámaras en los cruces', etiqueta: 'La forma', opciones: ['Rápida', 'La mejor'], hace: (o) => (o === 'La mejor' ? mejores() : camaras().laminas) },
  'dur-dosopt': { nombre: 'Mejorar poco a poco', hace: () => dosopt().laminas },
  'dur-pocos': { nombre: 'O una punta, o la otra', etiqueta: 'Cámaras', opciones: ['2', '3'], hace: (o) => decide(+o).laminas },
};
