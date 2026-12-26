// Gráficos de la sección 67: cómo enfrentar un problema. Las cuentas y las tablas salen de ejecutar el código.
import { hilera, operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, FUCSIA, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { rejilla } from './red.ts';

/* 67.1 */
const PREGUNTAS = ['¿Está ordenado, o se puede ordenar?', '¿Piden un tramo seguido?', '¿Hay relaciones entre cosas?', '¿Piden los k mejores?', '¿Hay que elegir en cada paso?', '¿Piden todas las soluciones?'];
const CASOS: Record<string, [string, number, string][]> = {
  'El tramo más largo sin letras repetidas': [['Un texto no tiene orden que ayude.', 0, ''], ['Sí: letras seguidas, y el más largo.', 1, 'ventana deslizante']],
  'El menor número de vuelos entre dos ciudades': [['No hay nada que ordenar.', 0, ''], ['No es un tramo de una lista.', 0, ''], ['Sí: ciudades unidas por vuelos, y todos cuentan igual.', 1, 'grafo, en anchura']],
  'De cuántas formas se paga una cuenta': [['Ordenar las monedas no resuelve nada.', 0, ''], ['No importa que vayan seguidas.', 0, ''], ['No hay relaciones entre las monedas.', 0, ''], ['No piden los mejores: piden cuántas.', 0, ''], ['Sí: qué moneda usar. Y se repiten las sumas.', 1, 'programación dinámica']],
};
export function pistas(o: string): Lamina[] {
  const c = CASOS[o], dib = (n: number) => `<div style="font-family:var(--mono);font-size:14px;line-height:2">${PREGUNTAS.map((p, i) => { const v = i < n ? c[i] : null; return `<div style="color:${v ? (v[1] ? LIMA : '#9a8cb0') : '#ffffff'}">${v ? (v[1] ? '● sí' : '○ no') : '·'} &nbsp;${p}</div>`; }).join('')}</div>`;
  return [{ html: operacion(o.toLowerCase()) + dib(0), frase: 'Haz las preguntas en orden, y párate en la primera que diga que sí.' }, ...c.map(([f, si, q], i) => ({ html: operacion(si ? q : o.toLowerCase()) + dib(i + 1), frase: si ? `${f} Lo primero que hay que probar: ${q}.` : f }))];
}
/* 67.3 y 67.4 */
export function seguidos(xs: number[], bruta: boolean): { mejor: number; miradas: number; laminas: Lamina[] } {
  let mejor = 0, miradas = 0; const l: Lamina[] = [], hay = new Set(xs), mira = (v: number) => { if (!bruta) { miradas++; return hay.has(v); } const i = xs.indexOf(v); miradas += i < 0 ? xs.length : i + 1; return i >= 0; };
  const foto = (frase: string, i = -1, racha: number[] = [], otro = -99) => l.push({ html: hilera(xs, (j) => (xs[j] === otro ? 'otro' : j === i ? 'actual' : racha.includes(xs[j]) ? 'encontrado' : '')) + operacion(`mejor ${mejor} · miradas ${miradas}`), frase }); foto(bruta ? 'Desde cada número se cuenta hacia arriba. Cada pregunta recorre la lista.' : 'Los números van a un conjunto. Preguntar si está uno cuesta una mirada.');
  xs.forEach((x, i) => { if (!bruta && mira(x - 1)) { foto(`El ${x} no es un comienzo: está el ${x - 1}. Se salta.`, i, [], x - 1); return; } let n = 1; while (mira(x + n)) n++; mejor = Math.max(mejor, n); foto(n === 1 ? `Desde el ${x}: el ${x + 1} no está. Largo 1.` : `Desde el ${x} se llega al ${x + n - 1}. Largo ${n}.`, i, Array.from({ length: n }, (_, k) => x + k)); });
  foto(`El más largo mide ${mejor}. Ha costado ${miradas} miradas.`); return { mejor, miradas, laminas: l };
}
/* 67.5 */
export function traza(xs: number[]): { sale: number; bien: number; laminas: Lamina[] } {
  const f: (number | string)[][] = [], l: Lamina[] = [], n = xs.length + 1, foto = (frase: string) => { const z = Array.from({ length: n }, (_, i) => f[i] ?? ['', '', '']); l.push({ html: `<pre style="font-family:var(--mono);font-size:14px;margin:0 0 10px;color:#fff">mayor = 0\nfor x in xs:\n    if x &gt; mayor: mayor = x</pre>` + rejilla(z, (r): Estado => (r === f.length - 1 ? 'actual' : ''), { cab: ['x', 'x > mayor', 'mayor'], w: 96, h: 32 }), frase }); };
  let m = 0; f.push(['—', '—', 0]); foto(`Entrada: ${xs.join(', ')}. Una columna por variable. Antes del bucle, mayor vale 0.`); for (const x of xs) { const s = x > m; if (s) m = x; f.push([x, s ? 'sí' : 'no', m]); foto(s ? `${x} es mayor que lo que había: mayor pasa a ${m}.` : `${x} no es mayor que ${m}: no cambia nada.`); }
  const bien = Math.max(...xs); foto(m === bien ? `Da ${m}, y es correcto. Con este ejemplo, el fallo no se ve.` : `Da ${m}, pero el mayor es ${bien}. El 0 del principio ganó a todos, y ni siquiera está en la lista.`); return { sale: m, bien, laminas: l };
}
/* 67.6 */
const ETAPAS: [string, number, string, string][] = [['entender', 5, CELESTE, 'Preguntas y un ejemplo. Todavía nada de código.'], ['ideas', 10, VIOLETA, 'La fuerza bruta, su coste, y cómo mejorarla. Se acuerda una antes de escribir.'], ['programar', 18, LIMA, 'Se escribe contando para qué sirve cada parte.'], ['probar', 7, AMARILLO, 'A mano, con un caso normal y dos raros. El coste final.'], ['tus preguntas', 5, FUCSIA, 'Unos minutos para preguntar tú.']];
export const MINUTOS = ETAPAS.map((e) => e[1]);
export function reloj(): Lamina[] {
  const T = MINUTOS.reduce((a, b) => a + b), W = 400, dib = (n: number) => { let x = 20; return svg('0 0 440 110', ETAPAS.map(([e, m, c], i) => { const w = (m / T) * W, r = `<rect x="${x}" y="30" width="${w - 3}" height="40" fill="${i <= n ? c : '#1b1226'}" stroke="${c}" stroke-width="2"/><text x="${x + w / 2 - 1}" y="55" font-size="14" fill="${i <= n ? '#060508' : '#fff'}" text-anchor="middle">${m}</text>${i === n ? `<text x="${Math.min(390, Math.max(50, x + w / 2))}" y="94" font-size="14" fill="${c}" text-anchor="middle">${e}</text>` : ''}`; x += w; return r; }).join(''), 'mapa'); };
  let a = 0; return [{ html: dib(-1), frase: `Una entrevista típica de ${T} minutos, repartida. Los números son minutos.` }, ...ETAPAS.map(([e, m, , f], i) => { const s = `Del ${a} al ${a + m}: ${e}. ${f}`; a += m; return { html: dib(i), frase: s }; })];
}
/* 67.7 */
export function ceros(ns: number[]): { r: number[]; laminas: Lamina[] } {
  const f = (n: number) => { let p = 1n; for (let i = 2n; i <= BigInt(n); i++) p *= i; return p; }, z = (n: number) => /0*$/.exec(String(f(n)))![0].length, l: Lamina[] = [], r = ns.map(z);
  const foto = (n: number, frase: string) => l.push({ html: rejilla(ns.map((v, i) => (i < n ? [v, String(f(v)).length > 14 ? `…${String(f(v)).slice(-10)}` : String(f(v)), r[i]] : [v, '', ''])), (i, c): Estado => (i === n - 1 ? 'actual' : c === 2 && i < n ? 'encontrado' : ''), { cab: ['n', 'multiplicado', 'ceros'], w: 128, h: 28 }), frase }); foto(0, '¿Con cuántos ceros acaba 1 × 2 × 3 × … × n? Si no sale, haz casos pequeños.');
  ns.forEach((n, i) => { const a = i ? r[i - 1] : 0; foto(i + 1, r[i] === a ? `Hasta el ${n}: ${r[i]} ${r[i] === 1 ? 'cero' : 'ceros'}.${i ? ' Igual que antes.' : ''}` : `Hasta el ${n}: ${r[i]}. ${r[i] - a === 1 ? 'Uno más.' : `Suben ${r[i] - a} de golpe: el ${n} tiene dos cincos.`}`); }); foto(ns.length, 'Sube en el 5, el 10, el 15, el 20… y el doble en el 25. Se trata de contar cincos.'); return { r, laminas: l };
}
/* Reto */
export function vuelta(g: number[], c: number[]): { r: number; laminas: Lamina[] } {
  const d = g.map((x, i) => x - c[i]), l: Lamina[] = []; let t = 0, s = 0; const foto = (frase: string, i = -1) => l.push({ html: rejilla([g, c, d], (f, j): Estado => (j === i ? (f === 2 ? 'actual' : 'aviso') : j === s ? 'encontrado' : j < s ? 'fuera' : ''), { cab: g.map((_, j) => j), lado: ['carga', 'gasta', 'queda'], w: 52, h: 32 }) + operacion(`salida ${s < g.length ? s : '—'} · tanque ${t}`), frase }); foto('En cada gasolinera, lo que se carga menos lo que gasta llegar a la siguiente.');
  d.forEach((x, i) => { t += x; if (t >= 0) foto(`Después de la ${i} quedan ${t}. Se sigue.`, i); else { const a = s; foto(`Después de la ${i} faltan ${-t}: no se llega.`, i); t = 0; s = i + 1; foto(a === i ? `La salida pasa a la ${s}.` : `Tampoco servía salir de una intermedia: habría llegado con menos. La salida pasa a la ${s}.`); } });
  const suma = d.reduce((a, b) => a + b, 0), r = suma >= 0 ? s : -1; foto(r < 0 ? `En total se carga menos de lo que se gasta: ${suma}. Imposible.` : `En total, ${suma ? `sobran ${suma}` : 'se carga justo lo que se gasta'}: se puede dar la vuelta saliendo de la ${s}.`); return { r, laminas: l };
}
export const entrevista: Record<string, Dibujo> = {
  'ent-pistas': { nombre: 'Preguntas para reconocer el patrón', etiqueta: 'Enunciado', opciones: Object.keys(CASOS), hace: pistas },
  'ent-seguidos': { nombre: 'Los seguidos más largos', etiqueta: 'Versión', opciones: ['Fuerza bruta', 'Con un conjunto'], hace: (o) => seguidos([8, 3, 20, 5, 4, 6], o === 'Fuerza bruta').laminas },
  'ent-traza': { nombre: 'Una traza a mano', etiqueta: 'Entrada', opciones: ['3, 9, 2', '-4, -2, -7'], hace: (o) => traza(o.split(', ').map(Number)).laminas },
  'ent-reloj': { nombre: 'Cuarenta y cinco minutos', hace: reloj },
  'ent-ceros': { nombre: 'Casos pequeños', hace: () => ceros([4, 5, 9, 10, 15, 20, 24, 25]).laminas },
  'ent-vuelta': { nombre: 'La vuelta entera', hace: () => vuelta([2, 3, 6, 1, 4], [4, 4, 2, 3, 3]).laminas },
};
