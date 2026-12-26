// Gráficos de la sección 55: compresión. Cada lámina sale de comprimir o descomprimir de verdad.
import { arbol, hilera, operacion, type Estado, type T } from './arboles.ts';
import { AMARILLO, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { rotulo } from './red.ts';

const ver = (c: string) => (c === ' ' ? '␣' : c), texto = (xs: string[], e: (i: number) => Estado) => hilera(xs.map(ver), e);
const veces = (n: number, una: string, varias: string) => `${n} ${n === 1 ? una : varias}`;

/* 55.1 */
export function rachas(t: string): { sale: string; laminas: Lamina[] } {
  const x = [...t], piezas: string[] = [], foto = (a: number, b: number, frase: string): Lamina => ({ html: rotulo('texto') + texto(x, (i) => (i >= a && i < b ? 'actual' : i < a ? 'encontrado' : '')) + rotulo('sale') + operacion(piezas.join(' ') || '—'), frase }), l = [foto(0, 0, `${x.length} signos. Se busca cuánto dura cada racha.`)];
  for (let i = 0; i < x.length;) { let j = i; while (x[j] === x[i]) j++; piezas.push(`${j - i}${x[i]}`); l.push(foto(i, j, `Racha de ${j - i}: se apunta «${j - i}${x[i]}».`)); i = j; }
  const sale = piezas.join(''); l.push(foto(x.length, x.length, `De ${x.length} signos a ${sale.length}. ${sale.length < x.length ? 'Ha encogido.' : 'Ha crecido: aquí no compensa.'}`)); return { sale, laminas: l };
}
/* 55.2 */
const ARBOL: T = { v: '·', id: 'r', h: [{ v: 'a', id: 'a' }, { v: '·', id: 'x', h: [{ v: 'n', id: 'n' }, { v: 'b', id: 'b' }] }] };
export function lee(bits: string): { sale: string; laminas: Lamina[] } {
  let n = ARBOL, sale = '', camino: (string | number)[] = []; const l: Lamina[] = [], foto = (i: number, frase: string) => l.push({ html: arbol(ARBOL, { e: (v) => (v === n.id ? (n.h ? 'actual' : 'encontrado') : ''), arista: (h) => (camino.includes(h) ? LIMA : ''), marca: (v) => ({ a: '0', n: '10', b: '11' })[v] ?? '' }) + rotulo('bits') + hilera([...bits], (k) => (k === i ? 'actual' : k < i ? 'fuera' : '')) + rotulo('sale') + operacion(sale || '—'), frase });
  foto(-1, 'Un 0 baja por la izquierda. Un 1, por la derecha. Se empieza en la raíz.');
  [...bits].forEach((b, i) => { n = n.h![Number(b)]!; camino.push(n.id!); if (n.h) foto(i, `Llega ${b}: se baja. Aún no es una hoja.`); else { sale += n.v; foto(i, `Llega ${b}: hoja. Sale una ${n.v}, y se vuelve a la raíz.`); n = ARBOL; camino = []; } });
  return { sale, laminas: l };
}
/* 55.3 */
export type Pieza = string | [number, number];
export function lz(t: string, ventana = 32, minimo = 3): { piezas: Pieza[]; laminas: Lamina[] } {
  const x = [...t], piezas: Pieza[] = [], di = (p: Pieza) => (typeof p === 'string' ? ver(p) : `(${p})`), l: Lamina[] = [], foto = (i: number, k: number, atras: number, frase: string) => l.push({ html: rotulo('texto') + texto(x, (j) => (j >= i && j < i + k ? 'actual' : atras && j >= i - atras && j < i - atras + k ? 'aviso' : j < i ? 'fuera' : '')) + rotulo('sale') + operacion(piezas.map(di).join('') || '—'), frase });
  foto(0, 0, 0, 'En cada sitio se busca hacia atrás: ¿esto ya ha salido?');
  for (let i = 0; i < x.length;) {
    let mejor = 0, atras = 0; for (let j = Math.max(0, i - ventana); j < i; j++) { let k = 0; while (i + k < x.length && x[j + k] === x[i + k]) k++; if (k > mejor) { mejor = k; atras = i - j; } }
    if (mejor >= minimo) { piezas.push([atras, mejor]); foto(i, mejor, atras, `«${x.slice(i, i + mejor).join('')}» ya salió ${atras} atrás. Se escribe (${atras},${mejor})${mejor > atras ? ': la copia se pisa a sí misma' : ''}.`); i += mejor; }
    else { piezas.push(x[i]); foto(i, 1, 0, mejor ? `Solo se repite ${veces(mejor, 'letra', 'letras')}: no compensa. Se escribe tal cual.` : 'No ha salido antes. Se escribe tal cual.'); i++; }
  }
  foto(x.length, 0, 0, `${x.length} letras en ${piezas.length} piezas.`); return { piezas, laminas: l };
}
/* 55.4 */
const tabla = (d: string[], nueva: number) => rotulo('diccionario') + hilera(d, (i) => (i === nueva ? 'aviso' : ''), (i) => i);
export function lzw(t: string): { codigos: number[]; laminas: Lamina[] } {
  const x = [...t], d = [...new Set(x)].sort(), codigos: number[] = [], l: Lamina[] = []; let w = '', ini = 0;
  const foto = (a: number, b: number, nueva: number, frase: string) => l.push({ html: rotulo('texto') + texto(x, (i) => (i >= a && i < b ? 'actual' : i < a ? 'fuera' : '')) + tabla(d, nueva) + rotulo('sale') + operacion(codigos.join(' ') || '—'), frase });
  foto(0, 0, -1, 'El diccionario empieza solo con las letras sueltas.');
  x.forEach((c, i) => { if (d.includes(w + c)) { w += c; return; } codigos.push(d.indexOf(w)); d.push(w + c); foto(ini, i, d.length - 1, `${w} se conoce, ${w + c} no. Sale ${codigos.at(-1)}, y ${w + c} será el ${d.length - 1}.`); w = c; ini = i; });
  codigos.push(d.indexOf(w)); foto(ini, x.length, -1, `Se acaba el texto con ${w}: sale ${codigos.at(-1)}. ${x.length} letras en ${codigos.length} números.`); return { codigos, laminas: l };
}
export function deslzw(codigos: number[], letras: string): { sale: string; laminas: Lamina[] } {
  const d = [...letras]; let w = '', sale = ''; const l: Lamina[] = [], foto = (i: number, frase: string) => l.push({ html: rotulo('códigos') + hilera(codigos, (k) => (k === i ? 'actual' : k < i ? 'fuera' : '')) + tabla(d, i > 0 ? d.length - 1 : -1) + rotulo('sale') + operacion(sale || '—'), frase });
  foto(-1, 'Solo llegan los números y las letras del principio. El diccionario se vuelve a construir.');
  codigos.forEach((k, i) => { const falta = k >= d.length, e = falta ? w + w[0] : d[k]; sale += e; if (w) d.push(w + e[0]); w = e; foto(i, falta ? `El ${k} aún no existe: es el que se está creando. Tiene que ser ${e}.` : i ? `El ${k} es ${e}. Se apunta lo anterior más una ${e[0]}: ${d.at(-1)}.` : `El ${k} es ${e}.`); }); return { sale, laminas: l };
}
/* 55.5 */
const TONOS = [98, 101, 97, 103, 180, 184, 181, 186];
export const redondea = (xs: number[], paso: number) => xs.map((x) => Math.floor((x + paso / 2) / paso) * paso);
export function tonos(paso: number): Lamina[] {
  const n = redondea(TONOS, paso), distintos = new Set(n).size, barras = (xs: number[]) => svg('0 0 430 190', xs.map((v, i) => { const g = Math.min(255, v), h = v * 0.72; return `<rect x="${12 + i * 52}" y="${158 - h}" width="42" height="${h}" fill="rgb(${g},${g},${g})" stroke="${VIOLETA}" stroke-width="2"/><text x="${33 + i * 52}" y="175" font-size="13" fill="${AMARILLO}">${v}</text>`; }).join(''), 'mapa');
  const error = Math.max(...n.map((x, i) => Math.abs(x - TONOS[i])));
  return [{ html: barras(TONOS), frase: 'Ocho puntos de una foto. Los cuatro primeros se parecen, y los cuatro últimos también.' }, { html: barras(n), frase: `Redondeados de ${paso} en ${paso}: ${distintos === 1 ? 'un solo tono' : `${distintos} tonos distintos`}. El que más cambia, cambia ${error}.` }, { html: barras(n) + rotulo('con rachas') + operacion(n.reduce<[number, number][]>((r, x) => { if (r.at(-1)?.[1] === x) r.at(-1)![0]++; else r.push([1, x]); return r; }, []).map(([k, x]) => `${k}×${x}`).join(' ')), frase: paso > 32 ? 'Ocupa muy poco, pero el cambio ya se nota.' : paso < 32 ? 'Aún hay muchos cambios: se ahorra poco.' : 'Con dos rachas basta. Los tonos exactos no se pueden recuperar.' }];
}
/* 55.6 */
export function deflate(): { piezas: Pieza[]; laminas: Lamina[] } {
  const t = 'na na na na na', { piezas } = lz(t), di = piezas.map((p) => (typeof p === 'string' ? ver(p) : `(${p})`)), f = (html: string, frase: string): Lamina => ({ html, frase }), cadena = (k: number) => hilera(['LZ77', 'Huffman', 'sobre'], (i) => (i === k ? 'actual' : i < k ? 'encontrado' : ''), (i) => i + 1);
  return { piezas, laminas: [f(cadena(-1) + rotulo('texto') + texto([...t], () => ''), `${t.length} letras. Primero, a quitar repeticiones.`), f(cadena(0) + rotulo('piezas') + hilera(di, (i) => (typeof piezas[i] === 'string' ? '' : 'aviso')), `LZ77 deja ${piezas.length} piezas: tres letras y una copia.`), f(cadena(1) + rotulo('piezas') + hilera(di, () => 'encontrado'), 'Huffman da menos bits a las piezas que más salen: letras y largos por un lado, distancias por otro.'), f(cadena(2) + hilera(['cabecera', 'datos', 'CRC', 'tamaño'], (i) => (i === 1 ? 'encontrado' : 'celeste'), () => ''), 'gzip añade una cabecera delante. Detrás, un número de control y el tamaño original.')] };
}
export const compresion: Record<string, Dibujo> = {
  'com-rachas': { nombre: 'Contar rachas', etiqueta: 'Texto', opciones: ['.....##....#', 'aaaabbb', 'casa'], hace: (o) => rachas(o).laminas },
  'com-leer': { nombre: 'Leer 110100100', hace: () => lee('110100100').laminas },
  'com-lz77': { nombre: 'Copiar de más atrás', etiqueta: 'Texto', opciones: ['tres tristes tigres', 'nananana', 'solo una vez'], hace: (o) => lz(o).laminas },
  'com-lzw': { nombre: 'Un diccionario que crece', etiqueta: 'Qué hace', opciones: ['Comprimir', 'Descomprimir'], hace: (o) => (o === 'Comprimir' ? lzw('ABABABA') : deslzw([0, 1, 2, 4], 'AB')).laminas },
  'com-tonos': { nombre: 'Redondear tonos de gris', etiqueta: 'De cuánto en cuánto', opciones: ['8', '32', '128'], hace: (o) => tonos(Number(o)) },
  'com-deflate': { nombre: 'Por dentro de gzip', hace: () => deflate().laminas },
};
