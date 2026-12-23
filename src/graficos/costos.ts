// Gráficos y cálculos de la sección 4, Notación O grande. Se prueban en pruebas/costos.test.ts.
import { celdas, type Lamina } from './base.ts';
import { duracion } from './historia.ts';

/* 4.1 · Dos computadoras: la rápida hace mil veces más pasos por segundo, pero ejecuta un algoritmo peor */
export const VELOCIDAD = { rapida: 1e9, lenta: 1e6 };
export const dosMaquinas = (n: number) => ({ rapida: (n * n) / VELOCIDAD.rapida, lenta: (n * Math.max(1, Math.log2(n))) / VELOCIDAD.lenta });
/** Un tiempo en la unidad que mejor se lee */
export function tiempo(s: number): string {
  if (s >= 1.38e10 * 31_557_600) return 'más que la edad del universo';
  if (s >= 1) return duracion(s);
  const [v, u] = s >= 1e-3 ? [s * 1e3, 'milisegundos'] : s >= 1e-6 ? [s * 1e6, 'microsegundos'] : [s * 1e9, 'nanosegundos'];
  const r = v < 10 ? Math.round(v * 10) / 10 : Math.round(v);
  return `${String(r).replace('.', ',')} ${r === 1 ? u.slice(0, -1) : u}`;
}

/* 4.2 y 4.6 · Una función entre dos cotas */
export const pasosDe = (n: number) => 3 * n + 8;
/** Desde qué n se cumple siempre 3n + 8 ≤ c·n; null si no pasa nunca */
export const desdeDonde = (c: number) => (c > 3 ? Math.ceil(8 / (c - 3)) : null);

/* 4.3 · Las complejidades comunes */
export interface Clase { id: string; nombre: string; f: (n: number) => number }
const factorial = (n: number) => { let p = 1; for (let i = 2; i <= n && p < Infinity; i++) p *= i; return p; };
export const CLASES: Clase[] = [
  { id: 'uno', nombre: '1', f: () => 1 },
  { id: 'log', nombre: 'log n', f: (n) => Math.log2(n) },
  { id: 'n', nombre: 'n', f: (n) => n },
  { id: 'nlog', nombre: 'n log n', f: (n) => n * Math.log2(n) },
  { id: 'n2', nombre: 'n²', f: (n) => n * n },
  { id: 'dos', nombre: '2ⁿ', f: (n) => 2 ** n },
  { id: 'fact', nombre: 'n!', f: factorial },
];
/** Un número de pasos escrito corto: 4950, 1 000 000 o «10 elevado a 30» */
export function corto(x: number): string {
  if (x === Infinity) return 'más de 10³⁰⁰';
  if (x < 1e10) return String(Math.round(x < 100 ? x * 10 : x * 1) / (x < 100 ? 10 : 1)).replace('.', ',').replace(/\B(?=(\d{3})+$)/g, x < 100 ? '' : '\u00a0');
  return `10${String(Math.round(Math.log10(x))).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])}, más o menos`;
}

/* 4.4 · Las vueltas de un ciclo, una por punto */
export type Forma = 'uno' | 'seguidos' | 'anidados' | 'triangulo' | 'mitades';
export const FORMAS: Record<Forma, { nombre: string; codigo: string[]; cuenta: (n: number) => string; costo: string; por: string }> = {
  uno: { nombre: 'Un ciclo', codigo: ['para i de 1 a n', '    paso'], cuenta: (n) => `${n}`, costo: 'O(n)', por: 'Una vuelta por elemento.' },
  seguidos: { nombre: 'Uno tras otro', codigo: ['para i de 1 a n', '    paso', 'para j de 1 a n', '    paso'], cuenta: (n) => `${n} + ${n}`, costo: 'O(n)', por: 'Se suman: 2n. El 2 no cambia la forma de crecer.' },
  anidados: { nombre: 'Uno dentro de otro', codigo: ['para i de 1 a n', '    para j de 1 a n', '        paso'], cuenta: (n) => `${n} × ${n}`, costo: 'O(n²)', por: 'Se multiplican: por cada i, todas las j.' },
  triangulo: { nombre: 'El de dentro crece', codigo: ['para i de 1 a n', '    para j de 1 a i', '        paso'], cuenta: (n) => `${n} × ${n + 1} ÷ 2`, costo: 'O(n²)', por: 'Es la escalera de la sección 3: más o menos la mitad de n², y la mitad tampoco cambia la forma de crecer.' },
  mitades: { nombre: 'Va por mitades', codigo: ['mientras n ≥ 1', '    paso', '    n ← n ÷ 2'], cuenta: () => '', costo: 'O(log n)', por: 'Cada vuelta deja la mitad.' },
};
/** Vueltas de cada fila del dibujo */
export function filas(forma: Forma, n: number): number[] {
  if (forma === 'uno') return [n];
  if (forma === 'seguidos') return [n, n];
  if (forma === 'anidados') return Array<number>(n).fill(n);
  if (forma === 'triangulo') return Array.from({ length: n }, (_, i) => i + 1);
  let v = 0; for (let x = n; x >= 1; x = Math.floor(x / 2)) v++;
  return [v];
}

/* 4.5 · Miradas de una búsqueda de uno en uno */
export const LISTA = [42, 17, 8, 63, 25, 91, 34, 56, 12, 70];
export const miradas = (lista: number[], x: number) => { const i = lista.indexOf(x); return i < 0 ? lista.length : i + 1; };

/* 4.7 · Un código, línea por línea */
export function repetidos(lista: number[]): Lamina[] {
  const laminas: Lamina[] = []; let pasos = 0;
  const pon = (i: number, j: number, frase: string, fin = false) => laminas.push({ html: `<p class="operacion">Comparaciones: ${pasos}</p>` + celdas(lista.map((t, k) => ({ t, e: k === i || k === j ? (fin ? 'encontrado' : 'actual') : k < i ? 'descartado' : '' }))), frase });
  pon(-1, -1, '¿Hay algún número repetido? Compara cada uno con los que tiene a su derecha.');
  for (let i = 0; i < lista.length; i++) for (let j = i + 1; j < lista.length; j++) {
    pasos++;
    if (lista[i] === lista[j]) { pon(i, j, `${lista[i]} y ${lista[j]} son iguales. Terminó con ${pasos} ${pasos === 1 ? 'comparación' : 'comparaciones'}.`, true); return laminas; }
    pon(i, j, `${lista[i]} y ${lista[j]} son distintos.`);
  }
  pon(-1, -1, `No hay repetidos. Es el peor caso: ${pasos} ${pasos === 1 ? 'comparación' : 'comparaciones'}, todas las parejas posibles.`);
  return laminas;
}
