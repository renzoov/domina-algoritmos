import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'postorden', plantilla: 'def postorden(pre, ino):\n    # Son el preorden y el inorden del mismo árbol, sin valores repetidos. Devuelve su postorden\n    return []\n' },
    javascript: { funcion: 'postorden', plantilla: 'function postorden(pre, ino) {\n  // Son el preorden y el inorden del mismo árbol, sin valores repetidos. Devuelve su postorden\n  return [];\n}\n' },
    typescript: { funcion: 'postorden', plantilla: 'function postorden(pre: number[], ino: number[]): number[] {\n  // Son el preorden y el inorden del mismo árbol, sin valores repetidos. Devuelve su postorden\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Siete nodos", argumentos: [[4, 2, 1, 3, 6, 5, 7], [1, 2, 3, 4, 5, 6, 7]], espera: [1, 3, 2, 5, 7, 6, 4] },
    { nombre: "Solo hacia la izquierda", argumentos: [[3, 2, 1], [1, 2, 3]], espera: [1, 2, 3] },
    { nombre: "Valores sin orden", argumentos: [[8, 5, 9, 1], [9, 5, 8, 1]], espera: [9, 5, 1, 8] },
    { nombre: "Uno", argumentos: [[6], [6]], espera: [6] },
    { nombre: "Vacío", argumentos: [[], []], espera: [] },
  ],
  solucion: `function postorden(p, n) { if (!p.length) return []; const k = n.indexOf(p[0]); return [...postorden(p.slice(1, k + 1), n.slice(0, k)), ...postorden(p.slice(k + 1), n.slice(k + 1)), p[0]]; }`,
} satisfies Ejercicio;
