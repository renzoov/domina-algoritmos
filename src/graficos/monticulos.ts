// Gráficos de la sección 27: montículos. Cada lámina es un estado real del arreglo.
import { arbol, fila, hilera, operacion, type Estado, type T } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

type E = Partial<Record<Estado, number[]>>;
const est = (m: E) => (i: number): Estado => (Object.keys(m) as Estado[]).find((e) => m[e]!.includes(i)) ?? '';
const completo = (xs: (number | string)[], i = 0): T | null => (i < xs.length ? { v: xs[i], id: i, h: [completo(xs, 2 * i + 1), completo(xs, 2 * i + 2)] } : null);
/** El árbol y, debajo, el arreglo que lo guarda. Las posiciones desde «vivos» ya no son del montículo */
const doble = (xs: (number | string)[], m: E = {}, op = '', vivos = xs.length, alto = 210) => (op ? operacion(op) : '') + arbol(completo(xs.slice(0, vivos)), { e: (i) => est(m)(Number(i)), alto }) + hilera(xs, est(m));
const padre = (i: number) => (i - 1) >> 1;
export type Foto = (xs: number[], m: E, frase: string) => void;
export const subir = (xs: number[], i: number, foto: Foto, antes = (a: number, b: number) => a < b, dice = 'menor'): number => {
  while (i > 0) { const p = padre(i); if (!antes(xs[i], xs[p])) { foto(xs, { encontrado: [i], aviso: [p] }, `El ${xs[i]} no es ${dice} que su padre, el ${xs[p]}. Se queda.`); return i; } foto(xs, { actual: [i], aviso: [p] }, `El ${xs[i]} es ${dice} que su padre, el ${xs[p]}: se cambian.`); [xs[i], xs[p]] = [xs[p], xs[i]]; i = p; }
  foto(xs, { encontrado: [0] }, `El ${xs[0]} ha llegado a la raíz.`); return i;
};
export const hundir = (xs: number[], i: number, n: number, foto: Foto, antes = (a: number, b: number) => a < b, dice = 'menor'): void => {
  for (;;) {
    const hs = [2 * i + 1, 2 * i + 2].filter((h) => h < n); if (!hs.length) { foto(xs, { encontrado: [i] }, `El ${xs[i]} ya no tiene hijos. Se queda.`); return; }
    const h = hs.length === 2 && antes(xs[hs[1]], xs[hs[0]]) ? hs[1] : hs[0]; if (!antes(xs[h], xs[i])) { foto(xs, { encontrado: [i], aviso: hs }, `Ningún hijo es ${dice} que el ${xs[i]}. Se queda.`); return; }
    foto(xs, { actual: [i], aviso: hs }, hs.length === 2 ? `De los hijos del ${xs[i]}, el ${dice} es el ${xs[h]}: se cambian.` : `Su único hijo, el ${xs[h]}, es ${dice} que el ${xs[i]}: se cambian.`); [xs[i], xs[h]] = [xs[h], xs[i]]; i = h;
  }
};
export const BASE = [1, 4, 2, 9, 5, 7, 3];
function regla(o: string): Lamina[] {
  const xs = o === 'De mínimos' ? BASE : o === 'De máximos' ? [9, 7, 5, 1, 4, 3, 2] : [1, 4, 2, 3, 5, 7, 6], max = o === 'De máximos', l: Lamina[] = [{ html: arbol(completo(xs)), frase: 'Primera condición: es un árbol completo. No hay huecos.' }];
  for (let i = 0; 2 * i + 1 < xs.length; i++) { const hs = [2 * i + 1, 2 * i + 2].filter((h) => h < xs.length), mal = hs.filter((h) => (max ? xs[h] > xs[i] : xs[h] < xs[i])); l.push({ html: arbol(completo(xs), { e: (k) => est(mal.length ? { actual: [i], otro: mal } : { actual: [i], aviso: hs })(Number(k)) }), frase: mal.length ? `El ${xs[mal[0]]} es menor que su padre, el ${xs[i]}. No es un montículo.` : `El ${xs[i]} no es ${max ? 'menor' : 'mayor'} que ninguno de sus hijos. Bien.` }); if (mal.length) return l; }
  l.push({ html: arbol(completo(xs), { e: (k) => (k === 0 ? 'encontrado' : '') }), frase: `Todos cumplen: el ${max ? 'mayor' : 'menor'} de todos, el ${xs[0]}, tiene que estar arriba.` }); return l;
}
function enArreglo(): Lamina[] { return [{ html: doble(BASE), frase: 'El árbol, leído por niveles, es el arreglo.' }, ...[0, 1, 2].map((i) => ({ html: doble(BASE, { actual: [i], aviso: [2 * i + 1, 2 * i + 2] }), frase: `Posición ${i}, el ${BASE[i]}. Hijos: 2 × ${i} + 1 = ${2 * i + 1} y 2 × ${i} + 2 = ${2 * i + 2}.` })), { html: doble(BASE, { actual: [6], aviso: [2] }), frase: 'Hacia arriba. Posición 6: su padre es (6 − 1) ÷ 2 = 2, sin decimales.' }]; }
export function insertar(x: number, base = BASE.slice(0, 6)): { laminas: Lamina[]; queda: number[] } {
  const xs = [...base], l: Lamina[] = [], foto: Foto = (y, m, frase) => l.push({ html: doble(y, m, `meter ${x}`), frase }); foto(xs, {}, `Un montículo de ${xs.length}. Llega el ${x}.`); xs.push(x); foto(xs, { actual: [xs.length - 1] }, `Entra al final: es el único sitio que no deja huecos.`); subir(xs, xs.length - 1, foto); return { laminas: l, queda: xs };
}
export function sacar(base = BASE): { laminas: Lamina[]; queda: number[] } {
  const xs = [...base], l: Lamina[] = [], foto: Foto = (y, m, frase) => l.push({ html: doble(y, m, 'sacar el menor'), frase }); foto(xs, { encontrado: [0] }, `El menor es la raíz, el ${xs[0]}. Queda un hueco arriba.`); foto(xs, { actual: [xs.length - 1], encontrado: [0] }, `Lo rellena el último, el ${xs.at(-1)}: es el único que se puede quitar sin dejar hueco.`); const u = xs.pop()!; xs[0] = u; foto(xs, { actual: [0] }, `Pero el ${u} no debería estar arriba. Hay que hundirlo.`); hundir(xs, 0, xs.length, foto); return { laminas: l, queda: xs };
}
export function construir(xs0 = [9, 7, 5, 3, 8, 2, 1]): { laminas: Lamina[]; queda: number[] } {
  const xs = [...xs0], l: Lamina[] = []; let op = 'construir'; const foto: Foto = (y, m, frase) => l.push({ html: doble(y, m, op), frase }); foto(xs, { aviso: xs.map((_, i) => i).filter((i) => 2 * i + 1 >= xs.length) }, 'Siete números sin orden. Las hojas ya son montículos de un solo nodo.');
  for (let i = padre(xs.length - 1); i >= 0; i--) { op = `hundir la posición ${i}`; hundir(xs, i, xs.length, foto); } op = 'construir'; foto(xs, {}, `Ya es un montículo: ${xs.join(', ')}.`); return { laminas: l, queda: xs };
}
export function heapsort(xs0 = [5, 9, 3, 7, 1, 8]): { laminas: Lamina[]; queda: number[] } {
  const xs = [...xs0], l: Lamina[] = [], may = (a: number, b: number) => a > b, nada: Foto = () => {}; let n = xs.length; const listos = () => xs.map((_, i) => i).filter((i) => i >= n), foto = (m: E, frase: string) => l.push({ html: doble(xs, { ...m, encontrado: [...(m.encontrado ?? []), ...listos()] }, '', n), frase });
  foto({}, `Hay que ordenar ${xs.join(', ')}.`); for (let i = padre(n - 1); i >= 0; i--) hundir(xs, i, n, nada, may); foto({ actual: [0] }, 'Primero se convierte en un montículo de máximos: el mayor queda en la posición 0.');
  while (n > 1) { const g = xs[0]; foto({ actual: [0], aviso: [n - 1] }, `El mayor, el ${g}, se cambia con el último del montículo.`); [xs[0], xs[n - 1]] = [xs[n - 1], xs[0]]; n--; hundir(xs, 0, n, nada, may); foto({ aviso: n > 1 ? [0] : [] }, n > 1 ? `El ${g} ya está en su sitio. El montículo encoge, y el ${xs[0]} sube a la raíz.` : `El ${g} ya está en su sitio, y el que queda, también.`); }
  n = 0; l.push({ html: hilera(xs, () => 'encontrado'), frase: `Ordenado: ${xs.join(', ')}. Sin usar otro arreglo.` }); return { laminas: l, queda: xs };
}
const TAREAS: [string, number][] = [['correo', 3], ['fuego', 1], ['foto', 3], ['pago', 2], ['copia', 5]];
export function cola(): { laminas: Lamina[]; salen: string[] } {
  const xs: [string, number, number][] = [], l: Lamina[] = [], salen: string[] = [], orden = () => [...xs].sort((a, b) => a[1] - b[1] || a[2] - b[2]), foto = (frase: string, x = '') => { const o = orden(); l.push({ html: `<p style="margin:0 0 4px;font-family:var(--mono);color:#ffd500">esperan (encima, su urgencia)</p>` + hilera(o.map((t) => t[0]).concat(o.length ? [] : ['—']), (i) => (o[i]?.[0] === x ? 'actual' : i === 0 && o.length ? 'encontrado' : ''), (i) => (o[i] ? o[i][1] : '')) + fila('atendidos', salen), frase }); };
  TAREAS.forEach(([t, p], i) => { xs.push([t, p, i]); foto(`Llega «${t}», con urgencia ${p}.${orden()[0][0] === t ? ' Es lo más urgente: será lo siguiente.' : ''}`, t); }); while (xs.length) { const t = orden()[0]; xs.splice(xs.indexOf(t), 1); const e = xs.some((y) => y[1] === t[1]); salen.push(t[0]); foto(`Se atiende «${t[0]}».${e ? ' Empataba con otra: gana la que llegó antes.' : ''}`); } return { laminas: l, salen };
}
export function cambiar(o: string): { laminas: Lamina[]; queda: number[] } {
  const [i, v] = o === 'El 9 pasa a 0' ? [3, 0] : [0, 6], xs = [...BASE], l: Lamina[] = [], foto: Foto = (y, m, frase) => l.push({ html: doble(y, m, o.toLowerCase()), frase }), a = xs[i]; foto(xs, { actual: [i] }, `El ${a} está en la posición ${i}. Cambia a ${v}.`); xs[i] = v; foto(xs, { actual: [i] }, v < a ? 'Ahora es más pequeño: solo puede chocar con su padre. Hay que subirlo.' : 'Ahora es más grande: solo puede chocar con sus hijos. Hay que hundirlo.'); if (v < a) subir(xs, i, foto); else hundir(xs, i, xs.length, foto); return { laminas: l, queda: xs };
}
export function kMayores(xs = [5, 2, 9, 4, 7, 1, 8], k = 3): { laminas: Lamina[]; queda: number[] } {
  let m: number[] = []; const l: Lamina[] = [], foto = (i: number, frase: string, e: Estado = 'actual') => l.push({ html: hilera(xs, (j) => (j === i ? e : j < i ? 'fuera' : '')) + arbol(completo(m), { e: (j) => (j === 0 && m.length === k ? 'aviso' : ''), alto: 125 }), frase });
  xs.forEach((x, i) => { const nada: Foto = () => {}; if (m.length < k) { m.push(x); subir(m, m.length - 1, nada); foto(i, `El ${x} entra: todavía hay sitio.${m.length === k ? ` El menor de los elegidos es el ${m[0]}.` : ''}`); } else if (x > m[0]) { const f = m[0]; m[0] = x; hundir(m, 0, k, nada); foto(i, `${x} es mayor que ${f}: entra el ${x} y se va el ${f}.`); } else foto(i, `${x} no es mayor que ${m[0]}, el peor de los elegidos. Ni entra.`, 'otro'); });
  l.push({ html: hilera(xs, (i) => (m.includes(xs[i]) ? 'encontrado' : 'fuera')) + arbol(completo(m), { e: () => 'encontrado', alto: 125 }), frase: `Los ${k} mayores: ${[...m].sort((a, b) => b - a).join(', ')}. Solo se han guardado ${k} números a la vez.` }); return { laminas: l, queda: [...m].sort((a, b) => a - b) };
}
export function mediana(xs = [5, 2, 8, 9, 1, 7]): { laminas: Lamina[]; medianas: number[] } {
  const bajos: number[] = [], altos: number[] = [], l: Lamina[] = [], ms: number[] = [], ord = (a: number, b: number) => a - b;
  for (const x of xs) { if (!bajos.length || x <= bajos.at(-1)!) bajos.push(x); else altos.push(x); bajos.sort(ord); altos.sort(ord); let mueve = ''; if (bajos.length > altos.length + 1) { const y = bajos.pop()!; altos.unshift(y); mueve = ` Hay demasiados abajo: pasa el ${y}.`; } else if (altos.length > bajos.length) { const y = altos.shift()!; bajos.push(y); mueve = ` Hay demasiados arriba: pasa el ${y}.`; } const par = bajos.length === altos.length, m = par ? (bajos.at(-1)! + altos[0]) / 2 : bajos.at(-1)!; ms.push(m); l.push({ html: operacion(`llega el ${x}`) + fila('la mitad baja: interesa el mayor', bajos, (i) => (i === bajos.length - 1 ? 'encontrado' : '')) + fila('la mitad alta: interesa el menor', altos, (i) => (i === 0 && par ? 'encontrado' : '')), frase: `Llega el ${x}.${mueve} Mediana: ${String(m).replace('.', ',')}${par ? `, entre ${bajos.at(-1)} y ${altos[0]}` : ''}.` }); } return { laminas: l, medianas: ms };
}
export const monticulos: Record<string, Dibujo> = {
  'monticulo-regla': { nombre: 'La regla del montículo', etiqueta: 'Montículo', opciones: ['De mínimos', 'De máximos', 'No lo es'], hace: regla },
  'monticulo-arreglo': { nombre: 'El montículo en un arreglo', hace: enArreglo },
  'monticulo-insertar': { nombre: 'Insertar y subir', etiqueta: 'Meter', opciones: ['0', '3', '8'], hace: (o) => insertar(Number(o), [1, 4, 2, 9, 5, 7]).laminas },
  'monticulo-sacar': { nombre: 'Sacar y bajar', hace: () => sacar().laminas },
  'monticulo-construir': { nombre: 'Construir el montículo', hace: () => construir().laminas },
  heapsort: { nombre: 'Heapsort', hace: () => heapsort().laminas },
  'cola-prioridad': { nombre: 'Una cola de prioridad', hace: () => cola().laminas },
  'monticulo-cambiar': { nombre: 'Cambiar una prioridad', etiqueta: 'Cambio', opciones: ['El 9 pasa a 0', 'El 1 pasa a 6'], hace: (o) => cambiar(o).laminas },
  'k-mayores': { nombre: 'Los 3 mayores', hace: () => kMayores().laminas },
  'mediana-flujo': { nombre: 'La mediana, dato a dato', hace: () => mediana().laminas },
};
