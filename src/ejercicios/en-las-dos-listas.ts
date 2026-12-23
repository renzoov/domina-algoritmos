import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comunes', plantilla: 'def comunes(a, b):\n    # Devuelve los números que están en las dos listas, sin repetir y en el orden de a\n    return a\n' },
    javascript: { funcion: 'comunes', plantilla: 'function comunes(a, b) {\n  // Devuelve los números que están en las dos listas, sin repetir y en el orden de a\n  return a;\n}\n' },
    typescript: { funcion: 'comunes', plantilla: 'function comunes(a: number[], b: number[]): number[] {\n  // Devuelve los números que están en las dos listas, sin repetir y en el orden de a\n  return a;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos comunes", argumentos: [[4, 9, 5, 4], [9, 4, 9, 8]], espera: [4, 9] },
    { nombre: "Ninguno", argumentos: [[1, 2], [3, 4]], espera: [] },
    { nombre: "Con repetidos", argumentos: [[1, 1, 1], [1, 1]], espera: [1] },
    { nombre: "Una vacía", argumentos: [[], [1]], espera: [] },
  ],
  solucion: `function comunes(a, b) { const s = new Set(b); return [...new Set(a)].filter((x) => s.has(x)); }`,
} satisfies Ejercicio;
