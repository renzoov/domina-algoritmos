import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suma_en_listas', plantilla: 'def suma_en_listas(a, b):\n    # Dos números, cada uno como una lista de cifras empezando por las unidades: 342 es [2, 4, 3]. Devuelve su suma, igual de colocada\n    return None\n' },
    javascript: { funcion: 'sumaEnListas', plantilla: 'function sumaEnListas(a, b) {\n  // Dos números, cada uno como una lista de cifras empezando por las unidades: 342 es [2, 4, 3]. Devuelve su suma, igual de colocada\n  return null;\n}\n' },
    typescript: { funcion: 'sumaEnListas', plantilla: 'function sumaEnListas(a: number[], b: number[]): number[] {\n  // Dos números, cada uno como una lista de cifras empezando por las unidades: 342 es [2, 4, 3]. Devuelve su suma, igual de colocada\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Con llevada", argumentos: [[2, 4, 3], [5, 6, 4]], espera: [7, 0, 8] },
    { nombre: "Distinto largo", argumentos: [[9, 9, 9], [1]], espera: [0, 0, 0, 1] },
    { nombre: "Cero", argumentos: [[0], [0]], espera: [0] },
    { nombre: "La llevada del final", argumentos: [[5], [5]], espera: [0, 1] },
    { nombre: "Más cifras de las que caben en un número", argumentos: [[9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], [2]], espera: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1] },
  ],
  solucion: `function sumaEnListas(a, b) { const r = []; let l = 0; for (let i = 0; i < a.length || i < b.length || l; i++) { const s = (a[i] ?? 0) + (b[i] ?? 0) + l; r.push(s % 10); l = s > 9 ? 1 : 0; } return r; }`,
} satisfies Ejercicio;
