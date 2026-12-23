import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'una_pasada', plantilla: 'def una_pasada(lista):\n    # Haz una sola pasada de burbuja, de izquierda a derecha, y devuelve la lista\n    return lista\n' },
    javascript: { funcion: 'unaPasada', plantilla: 'function unaPasada(lista) {\n  // Haz una sola pasada de burbuja, de izquierda a derecha, y devuelve la lista\n  return lista;\n}\n' },
    typescript: { funcion: 'unaPasada', plantilla: 'function unaPasada(lista: number[]): number[] {\n  // Haz una sola pasada de burbuja, de izquierda a derecha, y devuelve la lista\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco números", argumentos: [[5, 2, 4, 1, 3]], espera: [2, 4, 1, 3, 5] },
    { nombre: "Ya ordenada", argumentos: [[1, 2, 3]], espera: [1, 2, 3] },
    { nombre: "Al revés", argumentos: [[3, 2, 1]], espera: [2, 1, 3] },
    { nombre: "Uno", argumentos: [[7]], espera: [7] },
    { nombre: "Vacía", argumentos: [[]], espera: [] },
  ],
  solucion: `function unaPasada(l) { for (let i = 0; i + 1 < l.length; i++) if (l[i] > l[i + 1]) [l[i], l[i + 1]] = [l[i + 1], l[i]]; return l; }`,
} satisfies Ejercicio;
