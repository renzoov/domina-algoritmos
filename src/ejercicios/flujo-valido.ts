import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'valido', plantilla: 'def valido(cabe, lleva):\n    # cabe[a][b] es lo que cabe por la tubería de a a b, y lleva[a][b], lo que lleva. El agua sale del nodo 0 y va al último. ¿Es posible ese reparto?\n    return False\n' },
    javascript: { funcion: 'valido', plantilla: 'function valido(cabe, lleva) {\n  // cabe[a][b] es lo que cabe por la tubería de a a b, y lleva[a][b], lo que lleva. El agua sale del nodo 0 y va al último. ¿Es posible ese reparto?\n  return false;\n}\n' },
    typescript: { funcion: 'valido', plantilla: 'function valido(cabe: number[][], lleva: number[][]): boolean {\n  // cabe[a][b] es lo que cabe por la tubería de a a b, y lleva[a][b], lo que lleva. El agua sale del nodo 0 y va al último. ¿Es posible ese reparto?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Es posible", argumentos: [[[0, 5, 0], [0, 0, 4], [0, 0, 0]], [[0, 3, 0], [0, 0, 3], [0, 0, 0]]], espera: true },
    { nombre: "Se pasa de lo que cabe", argumentos: [[[0, 5, 0], [0, 0, 4], [0, 0, 0]], [[0, 5, 0], [0, 0, 5], [0, 0, 0]]], espera: false },
    { nombre: "Se pierde agua", argumentos: [[[0, 5, 0], [0, 0, 4], [0, 0, 0]], [[0, 5, 0], [0, 0, 4], [0, 0, 0]]], espera: false },
    { nombre: "Todo vacío", argumentos: [[[0, 5], [0, 0]], [[0, 0], [0, 0]]], espera: true },
  ],
  solucion: `function valido(c, l) { const n = c.length; for (let a = 0; a < n; a++) { let s = 0; for (let b = 0; b < n; b++) { if (l[a][b] < 0 || l[a][b] > c[a][b]) return false; s += l[a][b] - l[b][a]; } if (a > 0 && a < n - 1 && s !== 0) return false; } return true; }`,
} satisfies Ejercicio;
