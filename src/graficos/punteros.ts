// Gráficos de la sección 56: dos punteros. Cada lámina sale de ejecutar el algoritmo.
import { hilera, operacion, type Estado } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rotulo } from './red.ts';

/** Una fila con dos flechas debajo, i y j. Lo de fuera ya está descartado */
export const puntas = (xs: (string | number)[], i: number, j: number, e: Estado = 'actual', ni = 'i', nj = 'j') => hilera(xs, (k) => (k === i || k === j ? e : k < i || k > j ? 'fuera' : ''), (k) => k, (k) => (k === i && k === j ? `${ni} ${nj}` : k === i ? ni : k === j ? nj : ''));

/* 56.1 */
export function cuadrados(xs: number[]): { sale: number[]; laminas: Lamina[] } {
  const s: (number | string)[] = xs.map(() => '·'); let i = 0, j = xs.length - 1; const foto = (k: number, frase: string): Lamina => ({ html: rotulo('números') + puntas(xs, i, j) + rotulo('cuadrados') + hilera(s, (x) => (x === k ? 'encontrado' : '')), frase }), l = [foto(-1, 'Ordenados. El cuadrado más grande tiene que estar en una de las dos puntas.')];
  for (let k = xs.length - 1; k >= 0; k--) { const izq = Math.abs(xs[i]) > Math.abs(xs[j]), x = izq ? xs[i] : xs[j]; s[k] = x * x; l.push(foto(k, i === j ? `Solo queda ${x}: ${x * x}.` : `Entre ${xs[i]} y ${xs[j]}, crece más ${x}: ${x * x} va ${k === xs.length - 1 ? 'al final' : 'al siguiente hueco'}. Avanza ${izq ? 'i' : 'j'}.`)); if (izq) i++; else j--; }
  return { sale: s as number[], laminas: l };
}
/* 56.2 */
export function pareja(xs: number[], meta: number): { r: [number, number] | null; laminas: Lamina[] } {
  let i = 0, j = xs.length - 1; const l: Lamina[] = [{ html: puntas(xs, i, j) + operacion(`meta: ${meta}`), frase: 'Uno en cada punta: el menor y el mayor.' }];
  while (i < j) { const s = xs[i] + xs[j], h = puntas(xs, i, j, s === meta ? 'encontrado' : 'actual') + operacion(`${xs[i]} + ${xs[j]} = ${s}`); if (s === meta) { l.push({ html: h, frase: `¡${meta}! Están en las posiciones ${i} y ${j}.` }); return { r: [i, j], laminas: l }; } l.push({ html: h, frase: s < meta ? `Falta. Ni con el mayor llega: el ${xs[i]} no sirve con nadie. Avanza i.` : `Sobra. Ni con el menor cabe: el ${xs[j]} no sirve con nadie. Retrocede j.` }); if (s < meta) i++; else j--; }
  l.push({ html: puntas(xs, i, j, 'otro') + operacion('no hay'), frase: 'Se han juntado. No hay ninguna pareja.' }); return { r: null, laminas: l };
}
/* 56.3 */
export function unicos(o: number[]): { n: number; laminas: Lamina[] } {
  const xs = [...o]; let e = 0; const foto = (lee: number, frase: string): Lamina => ({ html: hilera(xs, (k) => (k === lee ? 'actual' : k < e ? 'encontrado' : k < lee ? 'fuera' : ''), (k) => k, (k) => (k === lee && k === e ? 'los dos' : k === lee ? 'lee' : k === e ? 'escribe' : '')), frase }), l = [foto(0, '«lee» mira todos. «escribe» marca dónde va el próximo que se quede.')];
  xs.forEach((_, i) => { const x = xs[i]; if (e === 0 || x !== xs[e - 1]) { xs[e++] = x; l.push(foto(i, `El ${x} es nuevo: se escribe en la posición ${e - 1}.`)); } else l.push(foto(i, `Otro ${x}: igual que el último que se quedó. Se salta.`)); });
  l.push(foto(xs.length, `Valen los ${e} primeros. Lo de detrás ya no importa.`)); return { n: e, laminas: l };
}
/* 56.4 */
export function mezcla(a: number[], b: number[]): { sale: number[]; laminas: Lamina[] } {
  const x: (number | string)[] = [...a, ...b.map(() => '·')]; let i = a.length - 1, j = b.length - 1, k = x.length - 1; const foto = (nuevo: number, frase: string): Lamina => ({ html: rotulo('a, con hueco detrás') + hilera(x, (p) => (p === nuevo ? 'encontrado' : p === i ? 'actual' : ''), (p) => p, (p) => (p === i ? 'i' : p === k ? 'k' : '')) + rotulo('b') + hilera(b, (p) => (p === j ? 'actual' : p > j ? 'fuera' : ''), (p) => p, (p) => (p === j ? 'j' : '')), frase }), l = [foto(-1, 'Los mayores van al final, donde hay hueco. i y j empiezan en el último de cada una.')];
  while (j >= 0) { const deA = i >= 0 && (x[i] as number) > b[j], v = deA ? x[i] : b[j], otro = deA ? b[j] : x[i]; if (deA) i--; else j--; x[k--] = v; l.push(foto(k + 1, i < 0 && !deA && otro === undefined ? `En a no queda nada: baja el ${v}.` : `${v} es mayor que ${otro}: va al hueco ${k + 1}.`)); }
  l.push(foto(-1, 'b está vacía. Lo que queda de a ya estaba en su sitio.')); return { sale: x as number[], laminas: l };
}
/* 56.5 */
export const PAREDES = [3, 7, 2, 5, 4, 6, 1];
export function agua(h: number[]): { mejor: number; laminas: Lamina[] } {
  const dibuja = (i: number, j: number, m: number) => { const X = (k: number) => 40 + k * 55, Y = (v: number) => 170 - v * 21, b = Math.min(h[i] ?? 0, h[j] ?? 0); return svg('0 0 430 205', `${j > i ? `<rect x="${X(i)}" y="${Y(b)}" width="${X(j) - X(i)}" height="${170 - Y(b)}" fill="${CELESTE}" opacity="0.35"/>` : ''}${h.map((v, k) => `<rect x="${X(k) - 5}" y="${Y(v)}" width="10" height="${170 - Y(v)}" fill="${k === i || k === j ? LIMA : VIOLETA}"/><text x="${X(k)}" y="${Y(v) - 9}" font-size="13" fill="#fff">${v}</text>${k === i || k === j ? `<text x="${X(k)}" y="187" font-size="14" fill="${AMARILLO}">${k === i ? 'i' : 'j'}</text>` : ''}`).join('')}`, 'mapa') + operacion(`mejor: ${m}`); };
  let i = 0, j = h.length - 1, m = 0; const l: Lamina[] = [];
  while (i < j) { const b = Math.min(h[i], h[j]), a = b * (j - i), sube = a > m; m = Math.max(m, a); l.push({ html: dibuja(i, j, m), frase: `Altura ${b}, ancho ${j - i}: ${a}. ${sube ? 'Es lo mejor hasta ahora. ' : ''}La más baja es ${b}: se deja atrás.` }); if (h[i] < h[j]) i++; else j--; }
  l.push({ html: dibuja(-1, -1, m), frase: `Se han juntado. Lo mejor es ${m}.` }); return { mejor: m, laminas: l };
}
/* 56.6 */
export function trios(o: number[]): { sale: number[][]; laminas: Lamina[] } {
  const x = [...o].sort((a, b) => a - b), sale: number[][] = [], l: Lamina[] = [{ html: rotulo('números') + hilera(o) + rotulo('ordenados') + hilera(x), frase: 'Primero se ordena. Así los iguales quedan juntos y se pueden usar las dos puntas.' }];
  const foto = (f: number, i: number, j: number, e: Estado, frase: string) => l.push({ html: hilera(x, (k) => (k === f ? 'aviso' : k === i || k === j ? e : k < i || k > j ? 'fuera' : ''), (k) => k, (k) => (k === f ? 'fijo' : k === i ? 'i' : k === j ? 'j' : '')) + rotulo('encontrados') + operacion(sale.map((t) => `(${t})`).join(' ') || '—'), frase });
  for (let f = 0; f < x.length - 2; f++) {
    if (f && x[f] === x[f - 1]) { foto(f, -1, -1, '', `Otro ${x[f]}: daría los mismos tríos. Se salta.`); continue; }
    let i = f + 1, j = x.length - 1; if (x[f] > 0) { foto(f, -1, -1, '', `Desde ${x[f]} todos son positivos: ya no pueden sumar cero.`); break; }
    while (i < j) { const s = x[f] + x[i] + x[j], t = `${x[f]} + ${x[i]} + ${x[j]} = ${s}`; if (s) { foto(f, i, j, 'actual', `${t}. ${s < 0 ? 'Falta: avanza i.' : 'Sobra: retrocede j.'}`); if (s < 0) i++; else j--; } else { sale.push([x[f], x[i], x[j]]); foto(f, i, j, 'encontrado', `${t}. ¡Un trío! Se mueven las dos, saltando iguales.`); do i++; while (i < j && x[i] === x[i - 1]); j--; } }
  }
  l.push({ html: rotulo('tríos') + operacion(sale.map((t) => `(${t})`).join(' ')), frase: `${sale.length} tríos, sin repetir ninguno.` }); return { sale, laminas: l };
}
/* Reto */
export function atrapada(h: number[]): { total: number; laminas: Lamina[] } {
  const alto = Math.max(...h), dentro = h.map((v, i) => Math.max(0, Math.min(Math.max(...h.slice(0, i + 1)), Math.max(...h.slice(i))) - v)), dibuja = (hasta: number) => svg(`0 0 430 ${alto * 26 + 40}`, h.map((v, i) => { const X = 215 - h.length * 27 + i * 54, Y = (k: number) => 10 + (alto - k) * 26; return `<rect x="${X}" y="${Y(v)}" width="52" height="${v * 26}" fill="${VIOLETA}"/>${i <= hasta && dentro[i] ? `<rect x="${X}" y="${Y(v + dentro[i])}" width="52" height="${dentro[i] * 26}" fill="${CELESTE}"/><text x="${X + 26}" y="${Y(v + dentro[i] / 2)}" font-size="14" fill="#0b0712">${dentro[i]}</text>` : ''}<text x="${X + 26}" y="${alto * 26 + 26}" font-size="13" fill="${AMARILLO}">${v}</text>`; }).join(''), 'mapa');
  const total = dentro.reduce((a, b) => a + b, 0), l: Lamina[] = [{ html: dibuja(-1), frase: 'Llueve sobre estos muros. ¿Cuánta agua se queda?' }];
  h.forEach((v, i) => { const a = Math.max(...h.slice(0, i + 1)), b = Math.max(...h.slice(i)); l.push({ html: dibuja(i), frase: dentro[i] ? `Sobre el muro ${i}: el más alto a la izquierda mide ${a} y a la derecha, ${b}. Caben ${Math.min(a, b)} − ${v} = ${dentro[i]}.` : `Sobre el muro ${i} no se queda nada.` }); });
  l.push({ html: dibuja(h.length), frase: `En total, ${lista(dentro.filter(Boolean))}: ${total}.` }); return { total, laminas: l };
}
const OPC: Record<string, number[]> = { 'Siete paredes': PAREDES, 'Todas iguales': [4, 4, 4, 4, 4] };
export const punteros: Record<string, Dibujo> = {
  'dos-cuadrados': { nombre: 'Cuadrados en orden', hace: () => cuadrados([-7, -2, 0, 3, 5]).laminas },
  'dos-pareja': { nombre: 'Una pareja que suma', etiqueta: 'Meta', opciones: ['10', '20', '14'], hace: (o) => pareja([1, 3, 4, 6, 8, 11], Number(o)).laminas },
  'dos-unicos': { nombre: 'Quitar repetidos', hace: () => unicos([1, 1, 2, 2, 2, 5]).laminas },
  'dos-mezcla': { nombre: 'Mezclar desde el final', etiqueta: 'Listas', opciones: ['1 4 7 y 2 5 6', '5 6 y 1 2'], hace: (o) => { const [a, b] = o.split(' y ').map((t) => t.split(' ').map(Number)); return mezcla(a, b).laminas; } },
  'dos-agua': { nombre: 'Entre dos paredes', etiqueta: 'Paredes', opciones: Object.keys(OPC), hace: (o) => agua(OPC[o]).laminas },
  'dos-trios': { nombre: 'Tríos que suman cero', hace: () => trios([2, -1, 0, 1, -1, 2, -3]).laminas },
  'dos-atrapada': { nombre: 'El agua entre los muros', hace: () => atrapada([4, 1, 3, 0, 2, 5]).laminas },
};
