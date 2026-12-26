import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'preorden', plantilla: 'def preorden(ino, post):\n    # Son el inorden y el postorden del mismo árbol, sin valores repetidos. Devuelve su preorden\n    return None\n' },
    javascript: { funcion: 'preorden', plantilla: 'function preorden(ino, post) {\n  // Son el inorden y el postorden del mismo árbol, sin valores repetidos. Devuelve su preorden\n  return null;\n}\n' },
    typescript: { funcion: 'preorden', plantilla: 'function preorden(ino: number[], post: number[]): number[] {\n  // Son el inorden y el postorden del mismo árbol, sin valores repetidos. Devuelve su preorden\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco", argumentos: [[1, 9, 2, 3, 7], [1, 2, 9, 7, 3]], espera: [3, 9, 1, 2, 7] },
    { nombre: "Solo a la izquierda", argumentos: [[1, 2, 3], [1, 2, 3]], espera: [3, 2, 1] },
    { nombre: "Solo a la derecha", argumentos: [[1, 2, 3], [3, 2, 1]], espera: [1, 2, 3] },
    { nombre: "Vacío", argumentos: [[], []], espera: [] },
  ],
  solucion: `function preorden(i, p) { if (!i.length) return []; const v = p[p.length - 1], c = i.indexOf(v); return [v, ...preorden(i.slice(0, c), p.slice(0, c)), ...preorden(i.slice(c + 1), p.slice(c, -1))]; }`,
} satisfies Ejercicio;
