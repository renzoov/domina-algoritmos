// Gráficos de la sección 43: divide y vencerás.
import { arbol, operacion, type Estado, type T } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { rejilla } from './red.ts';

const OCHO = [7, 2, 9, 4, 1, 8, 6, 3];
/** Filas de cajas: cada nivel parte en dos los trozos del anterior */
function cajas(filas: { t: string; e?: string }[][]): string {
  const c: Record<string, string> = { hoy: LIMA, listo: '#00e676', '': '#1f1433' };
  return svg(`0 0 430 ${filas.length * 46 + 2}`, filas.map((f, y) => { const w = 424 / f.length; return f.map((b, x) => `<rect x="${3 + x * w + 2}" y="${y * 46 + 4}" width="${w - 4}" height="36" fill="${c[b.e ?? '']}" stroke="${VIOLETA}" stroke-width="2"/><text x="${3 + (x + 0.5) * w}" y="${y * 46 + 22.5}" font-size="${f.length > 4 ? 13 : 15}" fill="${b.e ? '#0b0712' : '#fff'}">${b.t}</text>`).join(''); }).join(''), 'mapa');
}
export function extremos(xs: number[]): [number, number] { if (xs.length === 1) return [xs[0], xs[0]]; const m = xs.length >> 1, [a, b] = extremos(xs.slice(0, m)), [c, d] = extremos(xs.slice(m)); return [Math.min(a, c), Math.max(b, d)]; }
function partir(): Lamina[] {
  const niv = [1, 2, 4, 8].map((k) => Array.from({ length: k }, (_, i) => OCHO.slice((i * 8) / k, ((i + 1) * 8) / k))), l: Lamina[] = [], frases = ['¿Cuál es el menor y cuál el mayor? Ocho números de golpe.', 'Se parte por la mitad: dos problemas iguales, más pequeños.', 'Otra vez.', 'Trozos de un solo número. Aquí la respuesta es inmediata: él mismo es el menor y el mayor.'];
  for (let d = 0; d < 4; d++) l.push({ html: cajas(niv.slice(0, d + 1).map((f, y) => f.map((x) => ({ t: x.join(' '), e: y === d ? 'hoy' : '' })))), frase: frases[d] });
  for (let d = 2; d >= 0; d--) l.push({ html: cajas(niv.map((f, y) => f.map((x) => (y >= d ? { t: y === 3 ? String(x[0]) : extremos(x).join(' y '), e: y === d ? 'hoy' : 'listo' } : { t: x.join(' ') })))), frase: d ? `Se juntan de dos en dos: el menor de los menores, y el mayor de los mayores.` : `La última unión: ${extremos(OCHO).join(' y ')}. Siete uniones en total.` });
  return l;
}
export function niveles(a: number, b: number, d: number, n: number): { piezas: number; mide: number; cuesta: number }[] { const r: { piezas: number; mide: number; cuesta: number }[] = []; for (let m = n, p = 1; m >= 1; m /= b, p *= a) r.push({ piezas: p, mide: m, cuesta: p * m ** d }); return r; }
const CASOS: Record<string, [number, number, number, string]> = { 'Mezcla': [2, 2, 1, 'Todos los niveles cuestan igual: 16 por 5 niveles. Es n log n.'], 'Búsqueda binaria': [1, 2, 0, 'Un paso por nivel, y hay 5 niveles. Es log n.'], 'Karatsuba': [3, 2, 1, 'Cada nivel cuesta más que el anterior. Manda el último: las hojas.'], 'Dos mitades y n²': [2, 2, 2, 'Cada nivel cuesta la mitad. Manda el primero: es n².'] };
function maestro(o: string): Lamina[] {
  const [a, b, d, fin] = CASOS[o], ns = niveles(a, b, d, 16), max = Math.max(...ns.map((x) => x.cuesta));
  return ns.map((x, k) => ({ html: svg(`0 0 430 ${ns.length * 38 + 24}`, `<text x="60" y="10" font-size="13" fill="${CELESTE}">piezas</text><text x="215" y="10" font-size="13" fill="${CELESTE}">trabajo del nivel</text>` + ns.slice(0, k + 1).map((y, i) => { const w = Math.max(4, (y.cuesta / max) * 220); return `<text x="60" y="${i * 38 + 38}" font-size="14" fill="#fff">${y.piezas} de ${y.mide}</text><rect x="125" y="${i * 38 + 24}" width="${w}" height="28" fill="${i === k ? LIMA : VIOLETA}"/><text x="${125 + w + 26}" y="${i * 38 + 38}" font-size="15" fill="${AMARILLO}">${y.cuesta}</text>`; }).join(''), 'mapa'), frase: k === ns.length - 1 ? fin : k ? `Nivel ${k}: ${x.piezas} ${x.piezas === 1 ? 'pieza' : 'piezas'} de tamaño ${x.mide}. Entre todas, ${x.cuesta}.` : `El problema entero, de tamaño 16. Partir y juntar cuesta ${x.cuesta}.` }));
}
export function potencia(b: number, n: number): { r: number; laminas: Lamina[] } {
  const l: Lamina[] = [], es: number[] = []; for (let e = n; e > 0; e >>= 1) es.push(e); const rs: Record<number, number> = {}, foto = (i: number, frase: string) => l.push({ html: rejilla(es.map((e, k) => [`${b}^${e}`, k > i && rs[e] === undefined ? '' : e % 2 ? (e === 1 ? 'es la base' : `(${b}^${e >> 1})² × ${b}`) : `(${b}^${e >> 1})²`, rs[e] ?? '']), (f) => (f === i ? 'actual' : rs[es[f]] !== undefined ? 'encontrado' : ''), { cab: ['quiero', 'lo saco de', 'vale'], w: 130, h: 32 }), frase });
  es.forEach((e, i) => { if (e > 1) foto(i, `${b}^${e} se saca de ${b}^${e >> 1}, que es la mitad${e % 2 ? '. Como es impar, sobra uno: se multiplica por la base' : ''}.`); });
  for (let i = es.length - 1; i >= 0; i--) { const e = es[i], m = rs[e >> 1]; rs[e] = b ** e; foto(i, e === 1 ? `${b}^1 es ${b}. Ahora se vuelve hacia arriba.` : `${m} × ${m}${e % 2 ? ` × ${b}` : ''} = ${rs[e]}.${i ? '' : ` Hecho, en vez de ${n - 1} multiplicaciones.`}`); }
  return { r: b ** n, laminas: l };
}
function karatsuba(o: string): Lamina[] {
  const a = 12, b = 34, c = 56, d = 78, uno = { html: rejilla([['12', '34'], ['56', '78']], () => 'celeste', { cab: ['alta', 'baja'], lado: ['1234', '5678'], w: 80, h: 36 }), frase: 'Cada número se parte en dos mitades: 1234 es 12 × 100 + 34.' }, tab = (fs: [string, string | number][], k: number) => rejilla(fs.map((f, i) => (i <= k ? f : ['', ''])), (r) => (r === k ? 'actual' : r < k ? 'encontrado' : 'fuera'), { w: 200, h: 32 });
  if (o === 'Cuatro productos') { const fs: [string, number][] = [['12 × 56', a * c], ['12 × 78', a * d], ['34 × 56', b * c], ['34 × 78', b * d]]; return [uno, ...fs.map((f, k) => ({ html: tab(fs, k), frase: k < 3 ? `${f[0]} = ${f[1]}.` : `Cuatro productos de la mitad de cifras. Con ceros y sumas: 6 720 000 + ${a * d + b * c} × 100 + 2652 = 7 006 652.` }))]; }
  const fs: [string, string | number][] = [['12 × 56', 672], ['34 × 78', 2652], ['(12 + 34) × (56 + 78)', 6164], ['6164 − 672 − 2652', 2840]];
  return [uno, { html: tab(fs, 0), frase: 'Las partes altas: 672.' }, { html: tab(fs, 1), frase: 'Las partes bajas: 2652.' }, { html: tab(fs, 2), frase: 'El tercer producto, con las sumas: 46 × 134 = 6164. Lleva dentro los cuatro.' }, { html: tab(fs, 3), frase: 'Se restan los dos que ya se saben. Lo que queda es justo la parte del medio: 936 + 1904.' }, { html: operacion('7 006 652') + tab(fs, 3), frase: '672 con cuatro ceros, 2840 con dos, y 2652. Tres productos en vez de cuatro.' }];
}
export const PUNTOS: [number, number][] = [[2, 3], [5, 14], [8, 7], [13, 12], [18, 4], [22, 10], [25, 11], [29, 3], [33, 14], [38, 6]];
export const d2 = (a: number[], b: number[]) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
export const menor = (ps: [number, number][]) => { let m = Infinity, q: [number, number][] = []; ps.forEach((a, i) => ps.slice(i + 1).forEach((b) => { if (d2(a, b) < m) { m = d2(a, b); q = [a, b]; } })); return { m, q }; };
function cercanos(): Lamina[] {
  const X = (x: number) => 12 + x * 10.2, Y = (y: number) => 14 + y * 10.5, iz = PUNTOS.slice(0, 5), de = PUNTOS.slice(5), corte = 20, A = menor(iz), B = menor(de), d = Math.min(A.m, B.m), ancho = Math.sqrt(d);
  const pinta = (col: (p: number[]) => string, pares: [number, number][][] = [], linea = false, franja = false) => svg('0 0 430 185', (franja ? `<rect x="${X(corte - ancho)}" y="2" width="${ancho * 2 * 10.2}" height="180" fill="#2b1c47"/>` : '') + (linea ? `<path d="M${X(corte)} 2V182" stroke="${AMARILLO}" stroke-width="2" stroke-dasharray="6 5"/>` : '') + pares.map(([p, q]) => `<path d="M${X(p[0])} ${Y(p[1])}L${X(q[0])} ${Y(q[1])}" stroke="${LIMA}" stroke-width="4"/>`).join('') + PUNTOS.map((p) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="8" fill="${col(p)}" stroke="${VIOLETA}" stroke-width="2"/>`).join(''), 'mapa');
  const cel = (p: number[]) => (p[0] < corte ? CELESTE : '#ff7cc4'), dentro = (p: number[]) => Math.abs(p[0] - corte) < ancho, F = menor(PUNTOS.filter(dentro)).m;
  return [{ html: pinta(() => '#fff'), frase: 'Diez puntos. ¿Cuáles son los dos más cercanos? Por parejas serían 45 cuentas.' }, { html: pinta(cel, [], true), frase: 'Se ordenan de izquierda a derecha y se parten por la mitad.' }, { html: pinta(cel, [A.q as [number, number][]], true), frase: `En la mitad izquierda, la menor distancia al cuadrado es ${A.m}.` }, { html: pinta(cel, [A.q as [number, number][], B.q as [number, number][]], true), frase: `En la derecha, ${B.m}. De momento gana ${d}.` }, { html: pinta((p) => (dentro(p) ? LIMA : '#3a2d55'), [], true, true), frase: `Falta una pareja con un punto a cada lado. Solo puede mejorar si los dos están cerca de la línea: en la franja hay ${PUNTOS.filter(dentro).length} puntos.` }, { html: pinta(cel, [B.q as [number, number][]], true, true), frase: `En la franja, lo mejor es ${F}: no mejora. La respuesta es ${Math.min(d, F)}.` }];
}
function conviene(o: string): Lamina[] {
  let id = 0; const cuenta: Record<string, number> = {}, de: Record<number, string> = {}, fib = (n: number): T => { const y = id++; de[y] = String(n); cuenta[n] = (cuenta[n] ?? 0) + 1; return { v: n, id: y, h: n < 2 ? [] : [fib(n - 1), fib(n - 2)] }; }, mit = (a: number, b: number): T => { const y = id++, t = a === b ? `${a}` : `${a}-${b}`; de[y] = t; cuenta[t] = (cuenta[t] ?? 0) + 1; const m = (a + b) >> 1; return { v: t, id: y, h: a === b ? [] : [mit(a, m), mit(m + 1, b)] }; };
  const t = o === 'Fibonacci' ? fib(5) : mit(0, 3), rep = o === 'Fibonacci', e = (v: string | number): Estado => (cuenta[de[Number(v)]] > 1 && Number(de[Number(v)]) > 1 ? 'otro' : '');
  return [{ html: arbol(t, { ancho: rep ? 44 : 100, paso: 50 }), frase: rep ? 'Para fib(5) hacen falta fib(4) y fib(3). Cada círculo es una llamada.' : 'Ordenar las posiciones 0 a 3: primero 0-1 y 2-3, y luego cada una.' }, { html: arbol(t, { ancho: rep ? 44 : 100, paso: 50, e: (v) => (rep ? e(v) : 'encontrado') }), frase: rep ? 'En rosa, lo que se calcula más de una vez. Los trozos no son independientes: partir no basta.' : 'Ningún trozo se repite: cada uno tiene sus propias casillas. Aquí partir funciona.' }];
}
export const divide: Record<string, Dibujo> = {
  'div-partir': { nombre: 'Partir y juntar', hace: partir }, 'div-maestro': { nombre: 'El trabajo de cada nivel', etiqueta: 'Algoritmo', opciones: Object.keys(CASOS), hace: maestro }, 'div-potencia': { nombre: 'Potencia rápida', etiqueta: 'Cuenta', opciones: ['3^13', '2^20'], hace: (o) => potencia(...(o.split('^').map(Number) as [number, number])).laminas },
  'div-karatsuba': { nombre: 'Multiplicar por mitades', etiqueta: 'Manera', opciones: ['Cuatro productos', 'Tres productos'], hace: karatsuba }, 'div-cercanos': { nombre: 'Los dos más cercanos', hace: cercanos }, 'div-conviene': { nombre: '¿Se repite el trabajo?', etiqueta: 'Problema', opciones: ['Ordenar por mezcla', 'Fibonacci'], hace: conviene },
};
