import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'une', plantilla: 'def une(n, cables):\n    # ¿Los cables unen los n nodos entre sí, y no sobra ninguno?\n    return False\n' },
    javascript: { funcion: 'une', plantilla: 'function une(n, cables) {\n  // ¿Los cables unen los n nodos entre sí, y no sobra ninguno?\n  return false;\n}\n' },
    typescript: { funcion: 'une', plantilla: 'function une(n: number, cables: number[][]): boolean {\n  // ¿Los cables unen los n nodos entre sí, y no sobra ninguno?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Une justo", argumentos: [4, [[0, 1], [1, 2], [1, 3]]], espera: true },
    { nombre: "Sobra uno", argumentos: [3, [[0, 1], [1, 2], [2, 0]]], espera: false },
    { nombre: "Falta uno", argumentos: [4, [[0, 1], [2, 3]]], espera: false },
    { nombre: "Número justo, mal puestos", argumentos: [4, [[0, 1], [1, 2], [2, 0]]], espera: false },
    { nombre: "Un nodo", argumentos: [1, []], espera: true },
  ],
  solucion: `function une(n, cs) { const j = Array.from({ length: n }, (_, i) => i), b = (x) => (j[x] === x ? x : (j[x] = b(j[x]))); for (const [x, y] of cs) { if (b(x) === b(y)) return false; j[b(x)] = b(y); } return cs.length === n - 1; }`,
} satisfies Ejercicio;
