// Gráficos y cálculos de la sección 10. Se prueban en pruebas/datos.test.ts.
import { celdas, type Lamina } from './base.ts';

export const bisiesto = (a: number) => a % 4 === 0 && (a % 100 !== 0 || a % 400 === 0);
/** La versión con el error que hay que encontrar */
export const bisiestoMal = (a: number) => a % 4 === 0;

export function invarianteMayor(l: number[]): Lamina[] {
  const laminas: Lamina[] = []; let mayor = l[0];
  const foto = (i: number, frase: string, fin = false) => laminas.push({ html: `<p class="operacion">mayor = ${mayor}</p>` + celdas(l.map((t, k) => ({ t, e: k === i && !fin ? 'actual' : k <= i ? 'encontrado' : '' }))) + `<p class="cierto">✓ mayor es el más grande de ${fin ? 'toda la lista' : `los vistos: ${i + 1}`}</p>`, frase });
  foto(0, `Antes de empezar: solo has visto el ${l[0]}, así que es el mayor de los vistos. Se cumple.`);
  for (let i = 1; i < l.length; i++) { const antes = mayor; mayor = Math.max(mayor, l[i]); foto(i, l[i] > antes ? `${l[i]} supera a ${antes}: actualizas y la frase vuelve a ser cierta.` : `${l[i]} no supera a ${antes}: no tocas nada y la frase sigue siendo cierta.`); }
  foto(l.length - 1, 'Al terminar, los vistos son todos. La frase dice justo lo que querías demostrar.', true);
  return laminas;
}
export function domino(primera: boolean, paso: boolean, n = 10): boolean[] { const c: boolean[] = []; for (let i = 0; i < n; i++) c.push(i === 0 ? primera : paso && c[i - 1]); return c; }
export function collatz(n: number, tope = 1000): number[] { const r = [n]; while (n !== 1 && r.length <= tope) { n = n % 2 ? 3 * n + 1 : n / 2; r.push(n); } return r; }
export const seCruzan = (a: number[], b: number[]) => a[0] < b[1] && b[0] < a[1];

/* 10.6 · Pruebas aleatorias: «ordenar» pierde los repetidos */
export const ordenarMal = (l: number[]) => [...new Set(l)].sort((a, b) => a - b);
export const PROPIEDADES = {
  orden: { nombre: 'Queda en orden', cumple: (_: number[], r: number[]) => r.every((x, i) => i === 0 || r[i - 1] <= x) },
  tamano: { nombre: 'Tiene la misma cantidad', cumple: (l: number[], r: number[]) => l.length === r.length },
} as const;
export function buscaFallo(cumple: (l: number[], r: number[]) => boolean, veces = 100, azar: () => number = Math.random) {
  for (let i = 1; i <= veces; i++) {
    let l = Array.from({ length: Math.floor(azar() * 9) }, () => Math.floor(azar() * 10));
    if (cumple(l, ordenarMal(l))) continue;
    const pasos = [l];
    // Reducir: quita elementos mientras siga fallando
    for (let k = 0; k < l.length;) { const corta = l.filter((_, j) => j !== k); if (!cumple(corta, ordenarMal(corta))) { l = corta; pasos.push(l); k = 0; } else k++; }
    return { intento: i, pasos };
  }
  return null;
}
