import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'corte', plantilla: 'def corte(lista):\n    # Haz la partición de Hoare con el pivote del medio (redondeando hacia abajo) y devuelve la posición del corte. Hay al menos dos números\n    return 0\n' },
    javascript: { funcion: 'corte', plantilla: 'function corte(lista) {\n  // Haz la partición de Hoare con el pivote del medio (redondeando hacia abajo) y devuelve la posición del corte. Hay al menos dos números\n  return 0;\n}\n' },
    typescript: { funcion: 'corte', plantilla: 'function corte(lista: number[]): number {\n  // Haz la partición de Hoare con el pivote del medio (redondeando hacia abajo) y devuelve la posición del corte. Hay al menos dos números\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Siete números", argumentos: [[6, 2, 8, 4, 7, 3, 1]], espera: 3 },
    { nombre: "Todos iguales", argumentos: [[5, 5, 5, 5]], espera: 1 },
    { nombre: "Dos en orden", argumentos: [[1, 2]], espera: 0 },
    { nombre: "Dos al revés", argumentos: [[2, 1]], espera: 0 },
    { nombre: "En orden", argumentos: [[1, 2, 3, 4, 5]], espera: 2 },
  ],
  solucion: `function corte(l) { const p = l[(l.length - 1) >> 1]; let i = 0, j = l.length - 1; for (;;) { while (l[i] < p) i++; while (l[j] > p) j--; if (i >= j) return j; [l[i], l[j]] = [l[j], l[i]]; i++; j--; } }`,
} satisfies Ejercicio;
