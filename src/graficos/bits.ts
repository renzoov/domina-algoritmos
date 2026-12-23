// Gráficos de la sección 49: manipulación de bits.
import { fila, operacion, type Estado } from './arboles.ts';
import type { Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';
import { lista, rejilla } from './red.ts';

const N = 8, bin = (x: number, n = N) => (x & ((1 << n) - 1)).toString(2).padStart(n, '0');
/** Filas de 8 bits con su nombre; `hoy` es la posición (0 a la derecha) que se está mirando */
type F = { n: string; b: (string | number)[]; e?: (p: number) => Estado };
const tabla = (fs: F[]) => rejilla(fs.map((f) => f.b), (r, c) => fs[r].e?.(N - 1 - c) ?? (fs[r].b[c] === '1' ? 'celeste' : ''), { cab: Array.from({ length: N }, (_, i) => String(N - 1 - i)), lado: fs.map((f) => f.n), w: 40, h: 34 });
const fijo = (n: string, x: number, e?: (p: number) => Estado): F => ({ n, b: [...bin(x)], e });
/* 49.1 */
const OPS: Record<string, [string, (a: number, b: number) => number, string]> = { 'y (&)': ['&', (a, b) => a & b, 'los dos son 1'], 'o (|)': ['|', (a, b) => a | b, 'alguno es 1'], 'o exclusivo (^)': ['^', (a, b) => a ^ b, 'son distintos'] };
export const opera = (o: string, a: number, b: number) => OPS[o][1](a, b);
function operador(o: string): Lamina[] {
  const a = 12, b = 10;
  if (o === 'mover (<< y >>)') return [{ html: operacion('12') + tabla([fijo('12', 12)]), frase: 'El 12 es 8 + 4: los bits 3 y 2.' }, { html: operacion('12 << 1 = 24') + tabla([fijo('12', 12), fijo('<< 1', 24)]), frase: 'Todos un puesto a la izquierda, y entra un 0. Vale el doble.' }, { html: operacion('12 << 3 = 96') + tabla([fijo('12', 12), fijo('<< 3', 96)]), frase: 'Tres puestos: por 2, por 2 y por 2. 12 × 8 = 96.' }, { html: operacion('12 >> 1 = 6') + tabla([fijo('12', 12), fijo('>> 1', 6)]), frase: 'A la derecha: la mitad.' }, { html: operacion('12 >> 3 = 1') + tabla([fijo('12', 12), fijo('>> 3', 1)]), frase: 'El bit que sale por la derecha se pierde. 12 ÷ 8 es 1, sin decimales.' }];
  const [s, f, dice] = OPS[o], r = bin(f(a, b)), l: Lamina[] = [{ html: tabla([fijo('12', a), fijo('10', b), { n: s, b: Array(N).fill('') }]), frase: `Se comparan columna a columna. Sale 1 si ${dice}.` }];
  for (let p = 0; p < 4; p++) { const x = a >> p & 1, y = b >> p & 1, z = Number(r[N - 1 - p]), e = (q: number): Estado => (q === p ? 'actual' : ''); l.push({ html: tabla([fijo('12', a, (q) => (q === p ? 'otro' : a >> q & 1 ? 'celeste' : '')), fijo('10', b, (q) => (q === p ? 'otro' : b >> q & 1 ? 'celeste' : '')), { n: s, b: [...r].map((c, i) => (N - 1 - i <= p ? c : '')), e }]), frase: `Columna ${p}: ${x} y ${y}. ${z ? 'Sale 1.' : 'Sale 0.'}` }); }
  l.push({ html: operacion(`12 ${s} 10 = ${f(a, b)}`) + tabla([fijo('12', a), fijo('10', b), fijo(s, f(a, b), (q) => (f(a, b) >> q & 1 ? 'encontrado' : ''))]), frase: `Las demás columnas son 0. El resultado es ${f(a, b)}.` }); return l;
}
/* 49.2 */
function unBit(o: string): Lamina[] {
  const x = 42, l: Lamina[] = [{ html: operacion('42') + tabla([fijo('42', x)]), frase: 'Ocho luces. El 42 tiene encendidas la 5, la 3 y la 1.' }];
  const paso = (p: number, m: number, nom: string, s: string, r: number, f1: string, f2: string) => { l.push({ html: tabla([fijo('42', x), fijo(nom, m, (q) => (m >> q & 1 ? 'otro' : ''))]), frase: f1 }); l.push({ html: operacion(`42 ${s} ${nom.length > 7 ? 'máscara' : m} = ${r}`) + tabla([fijo('42', x), fijo(nom, m, (q) => (m >> q & 1 ? 'otro' : '')), fijo(s, r, (q) => (q === p ? 'actual' : r >> q & 1 ? 'encontrado' : ''))]), frase: f2 }); };
  if (o === 'Consultar') { paso(3, 8, '1 << 3', '&', x & 8, '¿Está encendida la 3? Se prepara un 1 en el puesto 3.', 'Con & solo sobrevive ese puesto. No da 0: encendida.'); paso(2, 4, '1 << 2', '&', x & 4, '¿Y la 2? Un 1 en el puesto 2.', 'Todo ceros: apagada.'); }
  else if (o === 'Encender') { paso(2, 4, '1 << 2', '|', x | 4, 'Para encender la 2, un 1 en su puesto.', 'Con | los demás se quedan como estaban, y la 2 se enciende.'); paso(3, 8, '1 << 3', '|', x | 8, '¿Y si ya estaba encendida, como la 3?', 'No pasa nada: sigue encendida.'); }
  else if (o === 'Apagar') paso(3, 255 ^ 8, '~(1<<3)', '&', x & ~8, 'Para apagar la 3, todo unos menos en su puesto.', 'Donde hay un 1, se deja lo que había. Donde hay un 0, se apaga.');
  else { paso(3, 8, '1 << 3', '^', x ^ 8, 'Para cambiar la 3, un 1 en su puesto.', 'Con ^ un 1 le da la vuelta. Estaba encendida: se apaga.'); paso(2, 4, '1 << 2', '^', x ^ 4, 'Con la 2, igual.', 'Estaba apagada: se enciende.'); } return l;
}
/* 49.3 */
export function cuenta(x: number): { r: number; laminas: Lamina[] } {
  const l: Lamina[] = [{ html: operacion(`${x}`) + tabla([fijo(String(x), x)]), frase: `¿Cuántos unos tiene ${x}? Restar 1 cambia el último 1 y los ceros que tiene detrás.` }]; let r = 0; for (let v = x; v; ) { const q = v & -v, p = Math.log2(q), n = v & (v - 1); r++; l.push({ html: operacion(`llevamos ${r}`) + tabla([fijo(String(v), v, (k) => (k === p ? 'actual' : v >> k & 1 ? 'celeste' : '')), fijo(`${v} − 1`, v - 1), fijo('&', n, (k) => (n >> k & 1 ? 'encontrado' : ''))]), frase: `${v} & ${v - 1} = ${n}. Ha desaparecido el último 1, el del puesto ${p}.${n ? '' : ` Queda 0: ${r} ${r === 1 ? 'uno' : 'unos'}.`}` }); v = n; } return { r, laminas: l };
}
/* 49.4 */
function esPotencia(o: string): Lamina[] { const x = Number(o), n = x & (x - 1); return [{ html: operacion(o) + tabla([fijo(o, x)]), frase: n ? `El ${x} tiene más de un 1.` : `El ${x} tiene un solo 1.` }, { html: tabla([fijo(o, x), fijo(`${x} − 1`, x - 1)]), frase: n ? 'Al restar 1 solo cambia la parte de la derecha.' : 'Al restar 1, ese 1 se apaga y todos los de su derecha se encienden.' }, { html: operacion(`${x} & ${x - 1} = ${n}`) + tabla([fijo(o, x), fijo(`${x} − 1`, x - 1), fijo('&', n, (k) => (n >> k & 1 ? 'aviso' : 'encontrado'))]), frase: n ? `Quedan unos: no es potencia de dos.` : `No coinciden en ningún puesto. Da 0: es potencia de dos.` }]; }
/* 49.5 */
export const PARES = [4, 7, 9, 7, 4];
export function solitario(xs: number[]): { r: number; laminas: Lamina[] } { let r = 0; const l: Lamina[] = [{ html: fila('números', xs) + tabla([fijo('lleva', 0)]), frase: 'Todos salen dos veces, menos uno. Se empieza en 0.' }]; xs.forEach((x, i) => { const a = r; r ^= x; l.push({ html: fila('números', xs, (k) => (k === i ? 'actual' : k < i ? 'fuera' : '')) + tabla([fijo('lleva', a), fijo(String(x), x, (k) => (x >> k & 1 ? 'otro' : '')), fijo('^', r, (k) => (r >> k & 1 ? 'encontrado' : ''))]), frase: `${a} ^ ${x} = ${r}.${xs.indexOf(x) < i ? ` El segundo ${x} deshace lo que hizo el primero.` : ''}${i === xs.length - 1 ? ` Queda ${r}: el que no tiene pareja.` : ''}` }); }); return { r, laminas: l }; }
/* 49.6 */
const COSAS = ['pan', 'uva', 'sal'];
function grupos(o: string): Lamina[] {
  if (o === 'Todos los grupos') return Array.from({ length: 8 }, (_, g) => { const q = COSAS.filter((_, k) => g >> k & 1); return { html: rejilla([[...bin(g, 3)]], (_, c): Estado => (g >> (2 - c) & 1 ? 'encontrado' : ''), { cab: ['sal', 'uva', 'pan'], w: 90, h: 44 }) + fila(`grupo ${g}`, q), frase: g ? `${g} en binario es ${bin(g, 3)}: ${lista(q)}.` : 'El 0 es el grupo vacío. Contar de 0 a 7 da los ocho grupos.' }; });
  const a = 0b1011, b = 0b0110, c = ['ana', 'eva', 'leo', 'mar'], q = (x: number) => rejilla([[...bin(x, 4)]], (_, k): Estado => (x >> (3 - k) & 1 ? 'encontrado' : ''), { cab: [...c].reverse(), w: 74, h: 34 }), nom = (x: number) => c.filter((_, k) => x >> k & 1); return [{ html: fila('juegan al fútbol', nom(a)) + q(a) + fila('juegan al tenis', nom(b)) + q(b), frase: 'Cuatro personas, un bit cada una. Dos grupos.' }, { html: fila('los dos: fútbol & tenis', nom(a & b)) + q(a & b), frase: 'Con &, las que están en los dos.' }, { html: fila('alguno: fútbol | tenis', nom(a | b)) + q(a | b), frase: 'Con |, las que están en alguno.' }, { html: fila('solo fútbol: fútbol & ~tenis', nom(a & ~b)) + q(a & ~b), frase: 'Con & ~, las del primero que no están en el segundo.' }, { html: fila('uno y no el otro: fútbol ^ tenis', nom(a ^ b)) + q(a ^ b), frase: 'Con ^, las que están en uno solo.' }];
}
/* 49.7 */
function negativo(o: string): Lamina[] {
  if (o === '100 + 100') return [{ html: tabla([fijo('100', 100), fijo('100', 100)]), frase: 'Con 8 bits con signo, el mayor número es 127.' }, { html: operacion('100 + 100 = −56') + tabla([fijo('100', 100), fijo('100', 100), fijo('suma', 200, (p) => (p === 7 ? 'aviso' : 200 >> p & 1 ? 'encontrado' : ''))]), frase: 'La suma, 200, enciende el bit del signo. Leído con signo es 200 − 256 = −56.' }];
  const x = Number(o.replace('−', '')); return [{ html: operacion(String(x)) + tabla([fijo(String(x), x)]), frase: `Se empieza con el ${x}, en 8 bits.` }, { html: tabla([fijo(String(x), x), fijo('~', ~x)]), frase: 'Se les da la vuelta a todos.' }, { html: operacion(`${o} = ${bin(-x)}`) + tabla([fijo(String(x), x), fijo('~', ~x), fijo('+ 1', -x, (p) => (p === 7 ? 'actual' : -x >> p & 1 ? 'encontrado' : ''))]), frase: `Y se suma 1. Así se guarda el ${o}. El primer bit, encendido, dice que es negativo.` }, { html: tabla([fijo(o, -x, (p) => (p === 7 ? 'aviso' : '')), { n: 'vale', b: [-128, 64, 32, 16, 8, 4, 2, 1], e: (p) => (-x >> p & 1 ? (p === 7 ? 'aviso' : 'encontrado') : 'fuera') }]), frase: `Comprobado: el bit 7 vale −128, y los demás suman ${128 - x}. Total, ${o}.` }];
}
export const bits: Record<string, Dibujo> = {
  'bit-operadores': { nombre: 'Columna a columna', etiqueta: 'Operador', opciones: [...Object.keys(OPS), 'mover (<< y >>)'], hace: operador }, 'bit-uno': { nombre: 'Una luz entre ocho', etiqueta: 'Acción', opciones: ['Consultar', 'Encender', 'Apagar', 'Cambiar'], hace: unBit }, 'bit-contar': { nombre: 'Quitar el último 1', etiqueta: 'Número', opciones: ['44', '255', '64'], hace: (o) => cuenta(Number(o)).laminas }, 'bit-potencia': { nombre: '¿Un solo 1?', etiqueta: 'Número', opciones: ['64', '40'], hace: esPotencia },
  'bit-xor': { nombre: 'El que no tiene pareja', hace: () => solitario(PARES).laminas }, 'bit-grupos': { nombre: 'Grupos en un número', etiqueta: 'Ver', opciones: ['Todos los grupos', 'Mezclar dos grupos'], hace: grupos }, 'bit-negativo': { nombre: 'Un número negativo por dentro', etiqueta: 'Número', opciones: ['−5', '−1', '100 + 100'], hace: negativo },
};
