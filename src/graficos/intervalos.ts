// Gráficos de la sección 60: intervalos. Cada lámina sale de ejecutar el algoritmo.
import { hilera, operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { COLOR, rotulo } from './red.ts';

export type Rato = [number, number];
/** Una fila por grupo, con sus ratos. «raya» es una línea vertical en esa hora */
export function horas(filas: Rato[][], e: (f: number, i: number) => Estado, [ini, fin]: Rato, raya?: number): string {
  const X = (t: number) => 14 + ((t - ini) * 402) / (fin - ini), al = filas.length * 27, salto = fin - ini > 12 ? 2 : 1;
  return svg(`0 0 430 ${al + 26}`, `${filas.map((rs, f) => rs.map(([a, b], i) => { const k = e(f, i), c = COLOR[k], g = k === 'fuera'; return `<rect x="${X(a)}" y="${f * 27 + 3}" width="${X(b) - X(a)}" height="22" fill="${c ?? (g ? '#120c1d' : '#1f1433')}" stroke="${g ? '#4a3d66' : VIOLETA}" stroke-width="2"/><text x="${(X(a) + X(b)) / 2}" y="${f * 27 + 14.5}" font-size="12" fill="${c ? '#0b0712' : g ? '#8f80ad' : '#fff'}">${a}-${b}</text>`; }).join('')).join('')}${raya === undefined ? '' : `<path d="M${X(raya)} 0V${al + 4}" stroke="${AMARILLO}" stroke-width="2.5" stroke-dasharray="5 4"/>`}${Array.from({ length: Math.floor((fin - ini) / salto) + 1 }, (_, k) => ini + k * salto).map((t) => `<text x="${X(t)}" y="${al + 16}" font-size="12" fill="${t === raya ? AMARILLO : CELESTE}">${t}</text>`).join('')}`, 'mapa');
}
const uno = (rs: Rato[]) => rs.map((r) => [r]), t = (r: Rato) => r.join('-');

/* 60.1 */
export function choca(cs: Rato[]): { r: [Rato, Rato] | null; laminas: Lamina[] } {
  const o = [...cs].sort((a, b) => a[0] - b[0]), m: Rato = [Math.min(...cs.map((c) => c[0])), Math.max(...cs.map((c) => c[1]))], l: Lamina[] = [{ html: horas(uno(cs), () => '', m), frase: 'Las citas, según las apuntaste. ¿Choca alguna? Son 10 parejas que mirar.' }, { html: horas(uno(o), () => 'celeste', m), frase: 'Ordenadas por la hora de empezar. Ahora solo pueden chocar primero las vecinas.' }];
  for (let i = 1; i < o.length; i++) { const mal = o[i][0] < o[i - 1][1]; l.push({ html: horas(uno(o), (k) => (k === i || k === i - 1 ? (mal ? 'otro' : 'actual') : k < i ? 'fuera' : ''), m, o[i - 1][1]), frase: `${t(o[i - 1])} acaba a las ${o[i - 1][1]}. ${t(o[i])} empieza a las ${o[i][0]}: ${mal ? '¡chocan!' : 'no chocan.'}` }); if (mal) return { r: [o[i - 1], o[i]], laminas: l }; }
  return { r: null, laminas: l };
}
/* 60.2 */
export function huecos(ag: Rato[][]): { libres: Rato[]; laminas: Lamina[] } {
  const o = ag.flatMap((a, f) => a.map((r, i) => ({ r, f, i }))).sort((a, b) => a.r[0] - b.r[0]), m: Rato = [1, 12], libres: Rato[] = [], vistos = new Set<string>(); let h = o[0].r[1]; const l: Lamina[] = [{ html: horas(ag, () => '', m), frase: 'Tres agendas, una por fila. ¿Cuándo están libres todos?' }];
  for (const { r, f, i } of o) { const hueco = r[0] > h, antes = h; if (hueco) libres.push([h, r[0]]); h = Math.max(h, r[1]); l.push({ html: horas(ag, (a, b) => (a === f && b === i ? 'actual' : vistos.has(`${a},${b}`) ? 'fuera' : ''), m, h) + rotulo('huecos') + operacion(libres.map(t).join(' ') || '—'), frase: hueco ? `${t(r)} empieza después de las ${antes}: de ${antes} a ${r[0]} no hay nadie. Un hueco.` : r[1] > antes || !vistos.size ? `${t(r)}: hay alguien ocupado hasta las ${h}.` : `${t(r)} acaba antes de las ${h}: no cambia nada.` }); vistos.add(`${f},${i}`); }
  return { libres, laminas: l };
}
/* 60.3 */
export function inserta(rs: Rato[], nuevo: Rato): { sale: Rato[]; laminas: Lamina[] } {
  let [a, b] = nuevo; const m: Rato = [0, 16], sale: Rato[] = [], l: Lamina[] = [], foto = (i: number, e: Estado, frase: string, fin: Rato[]) => l.push({ html: horas([rs, [[a, b]], fin], (f, k) => (f === 1 ? 'aviso' : f === 2 ? 'encontrado' : k === i ? e : k < i ? 'fuera' : ''), m), frase }); foto(-1, '', `Arriba, los que hay: ordenados y sin choques. Hay que meter el ${t(nuevo)}.`, []);
  let i = 0; for (; i < rs.length && rs[i][1] < a; i++) { sale.push(rs[i]); foto(i, 'celeste', `${t(rs[i])} acaba antes de las ${a}: se queda igual.`, sale); }
  for (; i < rs.length && rs[i][0] <= b; i++) { a = Math.min(a, rs[i][0]); b = Math.max(b, rs[i][1]); foto(i, 'otro', `${t(rs[i])} se toca con el nuevo: se pegan. Ahora es ${a}-${b}.`, sale); }
  sale.push([a, b]); foto(i, '', `Ya no se toca con ninguno más: ${a}-${b} se queda.`, sale); for (; i < rs.length; i++) { sale.push(rs[i]); foto(i, 'celeste', `${t(rs[i])} empieza después: se queda igual.`, sale); }
  return { sale, laminas: l };
}
/* 60.4 */
export function salas(rs: Rato[]): { n: number; laminas: Lamina[] } {
  const e = rs.map((r) => r[0]).sort((a, b) => a - b), s = rs.map((r) => r[1]).sort((a, b) => a - b), m: Rato = [Math.min(...e), Math.max(...s)]; let n = 0, lib = 0; const l: Lamina[] = [], foto = (i: number, frase: string) => l.push({ html: horas(uno(rs), (f) => (i >= 0 && rs[f][0] <= e[i] && e[i] < rs[f][1] ? 'celeste' : ''), m, i >= 0 ? e[i] : undefined) + rotulo('empiezan') + hilera(e, (k) => (k === i ? 'actual' : k < i ? 'fuera' : '')) + rotulo('acaban') + hilera(s, (k) => (k === lib ? 'aviso' : k < lib ? 'fuera' : '')) + operacion(`salas ${n}`), frase });
  foto(-1, 'Dos listas: a qué hora empieza una y a qué hora acaba otra. Cada una, ordenada por su lado.');
  e.forEach((h, i) => { const f = s[lib]; if (h >= f) { lib++; foto(i, `Empieza una a las ${h}. Otra ha acabado a las ${f}: usa su sala.`); } else { n++; foto(i, `Empieza una a las ${h}. La primera en acabar lo hace a las ${f}: hace falta otra sala.`); } }); return { n, laminas: l };
}
/* 60.5 */
export function barrido(vs: Rato[]): { mejor: number; cuando: number; laminas: Lamina[] } {
  const c = vs.flatMap(([a, b]): Rato[] => [[a, 1], [b, -1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), m: Rato = [c[0][0], c.at(-1)![0]]; let d = 0, mejor = 0, cuando = 0; const l: Lamina[] = [], foto = (i: number, frase: string) => l.push({ html: horas(uno(vs), (f) => (i >= 0 && vs[f][0] <= c[i][0] && c[i][0] < vs[f][1] ? 'celeste' : ''), m, i >= 0 ? c[i][0] : undefined) + rotulo('cambios') + hilera(c.map(([, x]) => (x > 0 ? '+1' : '−1')), (k) => (k === i ? 'actual' : k < i ? 'fuera' : ''), (k) => c[k][0]) + operacion(`dentro ${d} · mejor ${mejor}`), frase });
  foto(-1, 'Cada visita son dos cambios: uno entra y uno sale. Una línea recorre las horas.'); c.forEach(([h, x], i) => { d += x; const sube = d > mejor; if (sube) { mejor = d; cuando = h; } foto(i, x > 0 ? `A las ${h} entra uno: ${d} dentro.${sube ? ' Es el máximo hasta ahora.' : ''}` : `A las ${h} sale uno: ${d === 1 ? 'queda' : 'quedan'} ${d}.`); }); return { mejor, cuando, laminas: l };
}
/* Reto */
export type Edificio = [number, number, number];
export function horizonte(es: Edificio[]): { puntos: Rato[]; laminas: Lamina[] } {
  const xs = [...new Set(es.flatMap(([a, b]) => [a, b]))].sort((a, b) => a - b), fin = Math.max(...xs) + 1, X = (v: number) => 14 + (v * 402) / fin, Y = (h: number) => 130 - h * 20, puntos: Rato[] = []; let h = 0;
  const dib = (x?: number) => svg('0 0 430 155', `${es.map(([a, b, v]) => `<rect x="${X(a)}" y="${Y(v)}" width="${X(b) - X(a)}" height="${v * 20}" fill="#33205a" fill-opacity="0.7" stroke="${VIOLETA}" stroke-width="2"/>`).join('')}${puntos.map(([p, v], i) => { const sig = puntos[i + 1]?.[0] ?? x ?? fin; return `<path d="M${X(p)} ${Y(i ? puntos[i - 1][1] : 0)}V${Y(v)}H${X(sig)}" stroke="#00e676" stroke-width="4" fill="none"/><circle cx="${X(p)}" cy="${Y(v)}" r="5" fill="#00e676"/>`; }).join('')}${x === undefined ? '' : `<path d="M${X(x)} 0V134" stroke="${AMARILLO}" stroke-width="2" stroke-dasharray="5 4"/>`}${Array.from({ length: fin + 1 }, (_, k) => `<text x="${X(k)}" y="146" font-size="12" fill="${CELESTE}">${k}</text>`).join('')}`, 'mapa'), l: Lamina[] = [{ html: dib(), frase: 'Tres edificios. Se quiere su silueta contra el cielo.' }];
  for (const x of xs) { const a = Math.max(0, ...es.filter(([i, f]) => i <= x && x < f).map((e) => e[2])), igual = a === h; if (!igual) puntos.push([x, a]); l.push({ html: dib(x) + operacion(puntos.map((p) => `(${p})`).join(' ')), frase: igual ? `En ${x}, el más alto sigue midiendo ${a}. No hay punto nuevo.` : `En ${x}, el más alto pasa de ${h} a ${a}. Un punto.` }); h = a; }
  return { puntos, laminas: l };
}
export const intervalos: Record<string, Dibujo> = {
  'int-choca': { nombre: '¿Chocan dos citas?', hace: () => choca([[9, 10], [13, 15], [10, 12], [14, 16], [17, 18]]).laminas },
  'int-huecos': { nombre: 'Huecos en común', hace: () => huecos([[[1, 3], [6, 7]], [[2, 4]], [[2, 5], [9, 12]]]).laminas },
  'int-inserta': { nombre: 'Meter uno nuevo', etiqueta: 'Nuevo', opciones: ['4-8', '13-14'], hace: (o) => inserta([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], o.split('-').map(Number) as Rato).laminas },
  'int-salas': { nombre: 'Cuántas salas', hace: () => salas([[9, 12], [9, 10], [10, 11], [11, 13], [11, 12]]).laminas },
  'int-barrido': { nombre: 'Una línea que barre', hace: () => barrido([[9, 12], [10, 11], [11, 14], [11, 13], [13, 15]]).laminas },
  'int-horizonte': { nombre: 'La silueta', hace: () => horizonte([[1, 5, 3], [3, 7, 5], [9, 11, 2]]).laminas },
};
