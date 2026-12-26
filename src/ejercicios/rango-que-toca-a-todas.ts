import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'rango', plantilla: 'def rango(listas):\n    # Las listas están en orden y ninguna está vacía. Busca el intervalo [a, b] más corto que contenga al menos un número de cada una. En un empate, el de menor a\n    return None\n' },
    javascript: { funcion: 'rango', plantilla: 'function rango(listas) {\n  // Las listas están en orden y ninguna está vacía. Busca el intervalo [a, b] más corto que contenga al menos un número de cada una. En un empate, el de menor a\n  return null;\n}\n' },
    typescript: { funcion: 'rango', plantilla: 'function rango(listas: number[][]): [number, number] {\n  // Las listas están en orden y ninguna está vacía. Busca el intervalo [a, b] más corto que contenga al menos un número de cada una. En un empate, el de menor a\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres listas", argumentos: [[[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]], espera: [20, 24] },
    { nombre: "Número común", argumentos: [[[1, 2, 3], [3, 4], [0, 3, 9]]], espera: [3, 3] },
    { nombre: "Una lista", argumentos: [[[7, 8]]], espera: [7, 7] },
    { nombre: "Empate", argumentos: [[[1, 5], [2, 6]]], espera: [1, 2] },
  ],
  solucion: `function rango(ls) { const i = ls.map(() => 0); let r = null; while (true) { const v = ls.map((x, k) => x[i[k]]), a = Math.min(...v), b = Math.max(...v); if (!r || b - a < r[1] - r[0]) r = [a, b]; const k = v.indexOf(a); if (++i[k] === ls[k].length) return r; } }`,
} satisfies Ejercicio;
