// Motor de los dibujos de la ruta 6: redes de nodos y aristas, cuadrículas y tablas.
import type { Estado } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg } from './base.ts';

export const COLOR: Partial<Record<Estado, string>> = { actual: LIMA, encontrado: '#00e676', otro: '#ff7cc4', aviso: AMARILLO, celeste: CELESTE };
export const GRIS = '#4a3d66';
export type Arista = [string, string, (number | string)?];
export interface Red { n: Record<string, [number, number]>; a: Arista[]; dirigido?: boolean }
export interface Pinta { e?: (id: string) => Estado; /** Color de la arista i; '' es el normal */ a?: (i: number) => string; marca?: (id: string) => string | number; peso?: (i: number) => string | number | undefined; alto?: number; r?: number }
/** Nodos con sus aristas. Si hay ida y vuelta, cada flecha va por un lado */
export function red(g: Red, o: Pinta = {}): string {
  const r = o.r ?? 18, hay = new Set(g.a.map(([x, y]) => `${x}>${y}`));
  const lineas = g.a.map(([p, q, w], i) => {
    const [x1, y1] = g.n[p], [x2, y2] = g.n[q], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, s = g.dirigido && hay.has(`${q}>${p}`) ? 6 : 0, ox = -uy * s, oy = ux * s, c = o.a?.(i) || VIOLETA, fuerte = c !== VIOLETA && c !== GRIS;
    const ax = x1 + ux * r + ox, ay = y1 + uy * r + oy, bx = x2 - ux * (r + (g.dirigido ? 9 : 0)) + ox, by = y2 - uy * (r + (g.dirigido ? 9 : 0)) + oy, px = x2 - ux * (r + 1) + ox, py = y2 - uy * (r + 1) + oy, t = o.peso ? o.peso(i) : w;
    const punta = g.dirigido ? `<path d="M${px} ${py}L${bx - uy * 6 - ux * 2} ${by + ux * 6 - uy * 2}L${bx + uy * 6 - ux * 2} ${by - ux * 6 - uy * 2}Z" fill="${c}"/>` : '';
    const mx = (x1 + x2) / 2 + ox * 2.2, my = (y1 + y2) / 2 + oy * 2.2, an = String(t ?? '').length * 8 + 8;
    return `<path d="M${ax} ${ay}L${bx} ${by}" stroke="${c}" stroke-width="${fuerte ? 4.5 : 2.5}" fill="none"/>${punta}${t === undefined || t === '' ? '' : `<rect x="${mx - an / 2}" y="${my - 9}" width="${an}" height="18" fill="#0b0712"/><text x="${mx}" y="${my}" font-size="13" fill="${fuerte ? c : '#fff'}">${t}</text>`}`;
  }).join('');
  const nodos = Object.entries(g.n).map(([id, [x, y]]) => { const e = o.e?.(id) ?? '', c = COLOR[e], m = o.marca?.(id) ?? ''; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c ?? (e === 'fuera' ? '#120c1d' : '#1f1433')}" stroke="${e === 'fuera' ? GRIS : VIOLETA}" stroke-width="2.5"/><text x="${x}" y="${y}" font-size="15" fill="${c ? '#0b0712' : e === 'fuera' ? '#8f80ad' : '#fff'}">${id}</text>${m === '' ? '' : `<text x="${x}" y="${y - r - 9}" font-size="13" fill="${AMARILLO}" stroke="#0b0712" stroke-width="4" paint-order="stroke">${m}</text>`}`; }).join('');
  return svg(`0 0 430 ${o.alto ?? Math.max(...Object.values(g.n).map((p) => p[1])) + 30}`, lineas + nodos, 'mapa');
}
/** Cuadrícula: cada casilla con su texto y su estado. Con «cab» y «lado» sirve de tabla */
export function rejilla(xs: (string | number)[][], e: (f: number, c: number) => Estado | 'muro' = () => '', o: { cab?: (string | number)[]; lado?: (string | number)[]; w?: number; h?: number } = {}): string {
  const n = Math.max(...xs.map((x) => x.length)), izq = o.lado ? Math.max(...o.lado.map((x) => String(x).length)) * 8 + 14 : 0, w = Math.min(o.w ?? 40, (424 - izq) / n), h = o.h ?? Math.min(w, 38), x0 = 215 - (w * n + izq) / 2 + izq, y0 = o.cab ? 22 : 3;
  return svg(`0 0 430 ${y0 + h * xs.length + 4}`, (o.cab ?? []).map((t, c) => `<text x="${x0 + (c + 0.5) * w}" y="10" font-size="13" fill="${CELESTE}">${t}</text>`).join('') + xs.map((fila, f) => (o.lado ? `<text x="${x0 - izq / 2}" y="${y0 + (f + 0.5) * h}" font-size="13" fill="${CELESTE}">${o.lado[f]}</text>` : '') + fila.map((t, c) => { const k = e(f, c), col = k === 'muro' ? '#6b5b8a' : COLOR[k]; return `<rect x="${x0 + c * w + 1}" y="${y0 + f * h + 1}" width="${w - 2}" height="${h - 2}" fill="${col ?? (k === 'fuera' ? '#120c1d' : '#1f1433')}" stroke="${k === 'fuera' ? GRIS : VIOLETA}" stroke-width="1.5"/><text x="${x0 + (c + 0.5) * w}" y="${y0 + (f + 0.5) * h}" font-size="${w < 30 ? 12 : 15}" fill="${col ? '#0b0712' : k === 'fuera' ? '#8f80ad' : '#fff'}">${t}</text>`; }).join('')).join(''), 'mapa');
}
export const rotulo = (t: string) => `<p style="margin:8px 0 2px;font-family:var(--mono);color:${AMARILLO}">${t}</p>`;
export const lista = (xs: (string | number)[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} y ${xs.at(-1)}` : xs.join(''));
/** Vecinos de cada nodo, en orden alfabético */
export const vecinos = (g: Red) => { const m: Record<string, string[]> = Object.fromEntries(Object.keys(g.n).map((k) => [k, []])); for (const [a, b] of g.a) { m[a].push(b); if (!g.dirigido) m[b].push(a); } for (const k in m) m[k].sort(); return m; };
export const une = (g: Red, a: string, b: string) => g.a.findIndex(([x, y]) => (x === a && y === b) || (!g.dirigido && x === b && y === a));
