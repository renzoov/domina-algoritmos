import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'aplica', plantilla: 'def aplica(n, cambios):\n    # Empiezas con n ceros. Cada cambio es [a, b, d]: suma d a las posiciones de a hasta b. Devuelve cómo quedan al final, tocando solo dos casillas por cambio\n    return []\n' },
    javascript: { funcion: 'aplica', plantilla: 'function aplica(n, cambios) {\n  // Empiezas con n ceros. Cada cambio es [a, b, d]: suma d a las posiciones de a hasta b. Devuelve cómo quedan al final, tocando solo dos casillas por cambio\n  return [];\n}\n' },
    typescript: { funcion: 'aplica', plantilla: 'function aplica(n: number, cambios: number[][]): number[] {\n  // Empiezas con n ceros. Cada cambio es [a, b, d]: suma d a las posiciones de a hasta b. Devuelve cómo quedan al final, tocando solo dos casillas por cambio\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Dos que se pisan", argumentos: [5, [[1, 3, 10], [2, 4, 5]]], espera: [0, 10, 15, 15, 5] },
    { nombre: "Todo", argumentos: [3, [[0, 2, 7]]], espera: [7, 7, 7] },
    { nombre: "Uno resta", argumentos: [4, [[0, 3, 2], [1, 1, -2]]], espera: [2, 0, 2, 2] },
    { nombre: "Sin cambios", argumentos: [3, []], espera: [0, 0, 0] },
  ],
  solucion: `function aplica(n, cs) { const d = Array(n + 1).fill(0); for (const [a, b, x] of cs) { d[a] += x; d[b + 1] -= x; } let s = 0; return d.slice(0, n).map((x) => (s += x)); }`,
} satisfies Ejercicio;
