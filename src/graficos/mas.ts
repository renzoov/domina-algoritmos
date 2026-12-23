// Gráficos de la sección 32: skip list, cachés, Bloom, cola indexada, persistentes, hilos y textos.
import { arbol, bin, fila, hilera, operacion, type B, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

const COLOR: Partial<Record<Estado, string>> = { actual: LIMA, encontrado: '#00e676', otro: '#ff7cc4', aviso: AMARILLO, celeste: CELESTE };
const nom = (t: string) => `<p style="margin:8px 0 2px;font-family:var(--mono);color:${AMARILLO}">${t}</p>`;

/* 32.1 */
export const TORRES: [number, number][] = [[3, 1], [7, 2], [12, 1], [19, 3], [26, 1], [31, 2], [40, 1]];
export function saltos(x: number): { laminas: Lamina[]; esta: boolean; mirados: number } {
  const n = TORRES.length, X = (c: number) => 28 + c * 53, Y = (k: number) => 26 + (2 - k) * 52, pisado = new Set<string>(), l: Lamina[] = []; let mirados = 0;
  const f = (frase: string, c: number, k: number, mira = -1, e: Estado = 'aviso') => l.push({ frase, html: operacion(`buscar ${x}`) + svg('0 0 430 156', [2, 1, 0].map((q) => { const cs = [0, ...TORRES.flatMap(([, h], i) => (h > q ? [i + 1] : []))]; return cs.map((a, i) => (i + 1 < cs.length ? `<path d="M${X(a)} ${Y(q)}L${X(cs[i + 1])} ${Y(q)}" stroke="${VIOLETA}" stroke-width="2.5"/>` : '')).join('') + cs.map((a) => { const s: Estado = a === c && q === k ? 'actual' : a === mira && q === k ? e : pisado.has(`${a},${q}`) ? 'celeste' : '', t = COLOR[s]; return `<rect x="${X(a) - 19}" y="${Y(q) - 16}" width="38" height="32" fill="${t ?? '#1f1433'}" stroke="${VIOLETA}" stroke-width="2"/><text x="${X(a)}" y="${Y(q)}" font-size="14" fill="${t ? '#0b0712' : '#fff'}">${a ? TORRES[a - 1][0] : '·'}</text>`; }).join(''); }).join(''), 'mapa') });
  let c = 0; f('Abajo están todos. Arriba, solo algunos: son atajos. Se empieza arriba a la izquierda.', 0, 2);
  for (let k = 2; k >= 0; k--) { for (;;) { let s = c + 1; while (s <= n && TORRES[s - 1][1] <= k) s++; const fin = s > n, v = fin ? 0 : TORRES[s - 1][0]; if (!fin) mirados++; if (fin || v >= x) { const ya = k === 0 && v === x; f(ya ? `Abajo del todo, el siguiente es el ${x}: está. Se han mirado ${mirados} valores.` : `${fin ? 'No hay más en este nivel' : v === x ? `El siguiente es el ${v}, pero solo se avanza por los menores` : `El ${v} se pasa`}. ${k ? 'Se baja un nivel.' : `Y no hay más niveles: el ${x} no está.`}`, c, k, fin ? -1 : s, ya ? 'encontrado' : 'otro'); if (k === 0) return { laminas: l, esta: ya, mirados }; pisado.add(`${c},${k}`); break; } pisado.add(`${c},${k}`); f(`El ${v} es menor que ${x}: se avanza.`, s, k); c = s; } }
  return { laminas: l, esta: false, mirados };
}
/* 32.2 y 32.3 */
export function lru(pide = [...'ABCADB'], cabe = 3): { laminas: Lamina[]; fuera: string[] } {
  let o: string[] = []; const fuera: string[] = [], l: Lamina[] = [{ html: nom('reciente → antigua') + hilera(Array(cabe).fill('')), frase: `Una caché con sitio para ${cabe}. Delante va lo último que se ha usado.` }], f = (p: string, xs: string[], e: Estado, frase: string) => l.push({ html: operacion(`pedir ${p}`) + nom('reciente → antigua') + hilera([...xs, ...Array(cabe - xs.length).fill('')], (i) => (xs[i] === p ? e : i === 0 || xs[i] ? '' : 'fuera')) + fila('expulsadas', fuera), frase });
  for (const p of pide) { if (o.includes(p)) { o = [p, ...o.filter((x) => x !== p)]; f(p, o, 'encontrado', `La ${p} está: acierto. Pasa al frente, porque es la última usada.`); continue; } let t = ''; if (o.length === cabe) { t = o.pop()!; fuera.push(t); } o = [p, ...o]; f(p, o, 'actual', t ? `La ${p} no está, y no cabe. Sale la del final, la ${t}: es la que lleva más tiempo sin usarse.` : `La ${p} no está. Se trae y se pone delante.`); } return { laminas: l, fuera };
}
export function lfu(pide = [...'AABBCDC'], cabe = 3): { laminas: Lamina[]; fuera: string[] } {
  const c = new Map<string, { n: number; t: number }>(), fuera: string[] = [], l: Lamina[] = []; let t = 0;
  for (const p of pide) { t++; const h = c.get(p); let frase: string; if (h) { h.n++; h.t = t; frase = `La ${p} está: acierto. Ya la han pedido ${h.n} veces.`; } else { let q = ''; if (c.size === cabe) { q = [...c].sort((a, b) => a[1].n - b[1].n || a[1].t - b[1].t)[0][0]; frase = `No cabe. La menos usada es la ${q}, con ${c.get(q)!.n}: sale. Entra la ${p}, con 1.`; c.delete(q); fuera.push(q); } else frase = `La ${p} es nueva: entra con 1 uso.`; c.set(p, { n: 1, t }); } const xs = [...c]; l.push({ html: operacion(`pedir ${p}`) + nom('en la caché (debajo, sus usos)') + hilera([...xs.map((x) => x[0]), ...Array(cabe - xs.length).fill('')], (i) => (xs[i]?.[0] === p ? (h ? 'encontrado' : 'actual') : xs[i] ? '' : 'fuera'), () => '', (i) => (xs[i] ? String(xs[i][1].n) : '')) + fila('expulsadas', fuera), frase }); } return { laminas: l, fuera };
}
/* 32.4 */
export const casillas = (s: string, m = 16) => [31, 37, 41].map((k) => { let r = 0; for (const c of s) r = (r * k + c.charCodeAt(0)) % 1000003; return r % m; });
export function bloom(o: string): { laminas: Lamina[]; quiza: boolean } {
  const b = Array(16).fill(0), l: Lamina[] = [], f = (op: string, e: (i: number) => Estado, frase: string) => l.push({ html: operacion(op) + svg('0 0 430 122', b.map((v, i) => { const x = 33 + (i % 8) * 46, y = 14 + (i >> 3) * 56, c = COLOR[e(i)]; return `<text x="${x + 21}" y="${y - 5}" font-size="12" fill="${CELESTE}">${i}</text><rect x="${x}" y="${y + 4}" width="42" height="34" fill="${c ?? '#1f1433'}" stroke="${VIOLETA}" stroke-width="2"/><text x="${x + 21}" y="${y + 21}" font-size="15" fill="${c ? '#0b0712' : v ? '#fff' : '#8f80ad'}">${v}</text>`; }).join(''), 'mapa'), frase }); f('vacío', () => '', 'Dieciséis bits, todos a 0. No se guarda ninguna palabra.');
  for (const s of ['sol', 'mar']) { const c = casillas(s); c.forEach((i) => (b[i] = 1)); f(`guardar ${s}`, (i) => (c.includes(i) ? 'actual' : ''), `Tres funciones hash dan tres casillas para «${s}»: ${c.join(', ')}. Se ponen a 1.`); }
  const c = casillas(o); let quiza = true; for (let k = 0; k < 3; k++) { const si = b[c[k]] === 1; f(`¿está ${o}?`, (i) => (i === c[k] ? (si ? 'encontrado' : 'otro') : c.slice(0, k).includes(i) ? 'aviso' : ''), si ? `La casilla ${c[k]} está a 1.${k < 2 ? ' Puede ser. Se mira la siguiente.' : ''}` : `La casilla ${c[k]} está a 0. Si «${o}» se hubiera guardado, estaría a 1. No está, seguro.`); if (!si) { quiza = false; break; } }
  if (quiza) f(`¿está ${o}?`, (i) => (c.includes(i) ? 'encontrado' : ''), ['sol', 'mar'].includes(o) ? `Las tres a 1: «${o}» quizá está. Esta vez, sí.` : `Las tres a 1, y el filtro dice «quizá». Pero nadie guardó «${o}»: las pusieron «sol» y «mar». Es un falso positivo.`); return { laminas: l, quiza };
}
/* 32.5 */
export function indexada(): { laminas: Lamina[]; m: number[]; pos: number[] } {
  const pri = [20, 30, 50, 60, 40, 70], m = [0, 1, 2, 3, 4, 5], N = 'ABCDEF', pos = [0, 1, 2, 3, 4, 5], l: Lamina[] = [], T = (i: number): B => (i >= m.length ? null : [N[m[i]], T(2 * i + 1), T(2 * i + 2)]), op = operacion('la prioridad de D pasa a 10'), f = (e: (id: string) => Estado, frase: string) => l.push({ html: op + arbol(bin(T(0)), { e: (v) => e(String(v)), marca: (v) => String(pri[N.indexOf(String(v))]), lado: true, alto: 168 }) + nom('dónde está cada una') + hilera(pos, (i) => e(N[i]), (i) => N[i]), frase });
  f(() => '', 'Al lado de cada una, su prioridad. Abajo, una tabla dice en qué posición del montículo está.'); f((v) => (v === 'D' ? 'actual' : ''), 'La tabla dice que la D está en la posición 3. No hay que buscarla.'); pri[3] = 10; f((v) => (v === 'D' ? 'actual' : ''), 'Se cambia su prioridad. Ahora es menor que la de su padre: tiene que subir.');
  let i = 3; while (i && pri[m[i]] < pri[m[(i - 1) >> 1]]) { const p = (i - 1) >> 1; [m[i], m[p]] = [m[p], m[i]]; pos[m[i]] = i; pos[m[p]] = p; f((v) => (v === N[m[p]] ? 'actual' : v === N[m[i]] ? 'aviso' : ''), `Se intercambia con la ${N[m[i]]}. Y se corrigen las dos casillas de la tabla.`); i = p; }
  f((v) => (v === 'D' ? 'encontrado' : ''), 'La D ha llegado arriba: es la siguiente en salir. Dos intercambios, y nada de buscar.'); return { laminas: l, m, pos };
}
/* 32.6 */
function versiones(): Lamina[] {
  const V: [number, number, number][] = [[4, 150, 26], [2, 70, 86], [6, 230, 86], [1, 30, 146], [3, 110, 146], [5, 190, 146], [7, 270, 146]], W: [number, number, number][] = [[8, 390, 206], [7, 350, 146], [6, 310, 86], [4, 230, 26]], E: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  const f = (k: number, frase: string, sola = 0): Lamina => { const c = (a: number[], b: number[], n = false, gris = false) => `<path d="M${a[1]} ${a[2]}L${b[1]} ${b[2]}" stroke="${gris ? '#4a3d66' : n ? LIMA : VIOLETA}" stroke-width="2.5"/>`, nuevos = W.slice(0, k), viva = (i: number) => sola !== 2 || [1, 3, 4, 5].includes(i), o = (v: number[], n: boolean, gris: boolean) => `<circle cx="${v[1]}" cy="${v[2]}" r="18" fill="${gris ? '#120c1d' : n ? LIMA : '#1f1433'}" stroke="${gris ? '#4a3d66' : VIOLETA}" stroke-width="2.5"/><text x="${v[1]}" y="${v[2]}" font-size="15" fill="${gris ? '#6b5b8a' : n ? '#0b0712' : '#fff'}">${v[0]}</text>`;
    const apunta = (k >= 3 ? c(W[2], V[5], true, sola === 1) : '') + (k >= 4 ? c(W[3], V[1], true, sola === 1) : ''), nn = nuevos.map((v, i) => (i ? c(v, W[i - 1], true, sola === 1) : '')).join('');
    return { html: operacion('insertar 8') + svg('0 0 430 232', E.map(([a, b]) => c(V[a], V[b], false, !(viva(a) && viva(b)))).join('') + apunta + nn + V.map((v, i) => o(v, false, !viva(i))).join('') + nuevos.map((v) => o(v, true, sola === 1)).join('') + `<text x="100" y="26" font-size="12" fill="${CELESTE}">versión 1</text>${k >= 4 ? `<text x="285" y="26" font-size="12" fill="${CELESTE}">versión 2</text>` : ''}`, 'mapa'), frase }; };
  return [f(0, 'La versión 1. Hay que añadir el 8, sin tocar ninguno de estos nodos.'), f(1, 'El 8 es un nodo nuevo. Debería colgar del 7, pero el 7 no se puede cambiar.'), f(2, 'Se copia el 7, con el 8 como hijo derecho.'), f(3, 'Y el 6, que ahora apunta al 7 nuevo. Su hijo izquierdo, el 5, es el de siempre.'), f(4, 'Y la raíz. Su hijo izquierdo es el 2 viejo, con todo lo que tiene debajo.'), f(4, 'La versión 1 sigue entera, como si nada hubiera pasado.', 1), f(4, 'Y la versión 2 comparte con ella cuatro nodos. Solo se han creado cuatro.', 2)];
}
/* 32.7 */
export function hilos(o: string): { laminas: Lamina[]; valor: number } {
  let v = 5; const l: Lamina[] = [], ve: (string | number)[] = ['', ''], f = (e: number, frase: string, c: Estado = '') => l.push({ html: nom('contador') + hilera([v], () => c, () => '') + nom('lo que ha leído cada hilo') + hilera(ve, (i) => (i === e ? 'actual' : ''), (i) => `hilo ${i + 1}`), frase }); f(-1, 'Un contador vale 5. Dos hilos quieren sumarle 1. Debería acabar en 7.');
  if (o === 'Sin cerrojo') { ve[0] = v; f(0, 'El hilo 1 lee el 5.'); ve[1] = v; f(1, 'Antes de que el 1 escriba, el hilo 2 también lee el 5.'); v = 6; f(0, 'El hilo 1 escribe 5 + 1 = 6.', 'encontrado'); f(1, 'El hilo 2 escribe 5 + 1 = 6. Ha pisado la suma del otro: se ha perdido una.', 'otro'); }
  else { ve[0] = v; f(0, 'El hilo 1 toma el cerrojo y lee el 5.'); f(1, 'El hilo 2 quiere entrar, pero el cerrojo está cogido: espera.', 'aviso'); v = 6; f(0, 'El hilo 1 escribe 6 y suelta el cerrojo.', 'encontrado'); ve[1] = v; f(1, 'Ahora entra el hilo 2. Lee el 6.'); v = 7; f(1, 'Escribe 7. No se ha perdido nada, pero ha tenido que esperar.', 'encontrado'); } return { laminas: l, valor: v };
}
/* 32.8 */
export function hueco(): { laminas: Lamina[]; texto: string } {
  const b = [...'csa', ...Array(5).fill('')], l: Lamina[] = []; let i = 3, j = 8; const f = (op: string, frase: string, e: (k: number) => Estado = () => '') => l.push({ html: operacion(op) + hilera(b, (k) => (k >= i && k < j ? 'fuera' : e(k)), (k) => (k === i ? 'cursor' : '')), frase }); f('csa', 'El texto «csa», con un hueco de cinco casillas justo donde está el cursor.');
  for (let k = 0; k < 2; k++) { b[--j] = b[--i]; b[i] = ''; f('cursor a la izquierda', `La «${b[j]}» cruza al otro lado del hueco. Es lo único que se mueve.`, (q) => (q === j ? 'aviso' : '')); } b[i++] = 'a'; f('escribir a', 'La «a» entra en el hueco. No se ha movido ninguna otra letra.', (q) => (q === i - 1 ? 'actual' : '')); b[i++] = 'n'; b[i - 1] = ''; i--; f('escribir y borrar', 'Escribir una «n» y borrarla es ampliar otra vez el hueco: un paso.'); const texto = b.filter((_, k) => k < i || k >= j).join(''); f(texto, `El texto es lo de la izquierda más lo de la derecha: «${texto}».`, () => 'encontrado'); return { laminas: l, texto };
}
export const mas: Record<string, Dibujo> = {
  'mas-skip': { nombre: 'Buscar en una skip list', etiqueta: 'Buscar', opciones: ['26', '12', '35'], hace: (o) => saltos(Number(o)).laminas },
  'mas-lru': { nombre: 'Una caché LRU', hace: () => lru().laminas },
  'mas-lfu': { nombre: 'Una caché LFU', hace: () => lfu().laminas },
  'mas-bloom': { nombre: 'Un filtro de Bloom', etiqueta: 'Preguntar por', opciones: ['sol', 'luz', 'rio'], hace: (o) => bloom(o).laminas },
  'mas-indexada': { nombre: 'Cambiar una prioridad', hace: () => indexada().laminas },
  'mas-versiones': { nombre: 'Dos versiones de un árbol', hace: versiones },
  'mas-hilos': { nombre: 'Dos hilos y un contador', etiqueta: 'Caso', opciones: ['Sin cerrojo', 'Con cerrojo'], hace: (o) => hilos(o).laminas },
  'mas-hueco': { nombre: 'Un texto con hueco', hace: () => hueco().laminas },
};
