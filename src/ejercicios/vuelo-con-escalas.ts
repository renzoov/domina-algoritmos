import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'precio', plantilla: 'def precio(n, vuelos, a, b, maximo):\n    # Vuelos dirigidos [x, y, precio]. El precio más bajo de a a b usando como mucho «maximo» vuelos. Si no se puede, -1\n    return -1\n' },
    javascript: { funcion: 'precio', plantilla: 'function precio(n, vuelos, a, b, maximo) {\n  // Vuelos dirigidos [x, y, precio]. El precio más bajo de a a b usando como mucho «maximo» vuelos. Si no se puede, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'precio', plantilla: 'function precio(n: number, vuelos: number[][], a: number, b: number, maximo: number): number {\n  // Vuelos dirigidos [x, y, precio]. El precio más bajo de a a b usando como mucho «maximo» vuelos. Si no se puede, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Con dos vuelos", argumentos: [4, [[0, 1, 100], [1, 2, 100], [2, 3, 100], [0, 3, 500], [1, 3, 250]], 0, 3, 2], espera: 350 },
    { nombre: "Con tres", argumentos: [4, [[0, 1, 100], [1, 2, 100], [2, 3, 100], [0, 3, 500], [1, 3, 250]], 0, 3, 3], espera: 300 },
    { nombre: "Solo directo", argumentos: [4, [[0, 1, 100], [1, 2, 100], [2, 3, 100], [0, 3, 500], [1, 3, 250]], 0, 3, 1], espera: 500 },
    { nombre: "Imposible", argumentos: [3, [[0, 1, 10], [1, 2, 10]], 0, 2, 1], espera: -1 },
  ],
  solucion: `function precio(n, vs, a, b, k) { let d = Array(n).fill(Infinity); d[a] = 0; for (let i = 0; i < k; i++) { const s = [...d]; for (const [x, y, p] of vs) s[y] = Math.min(s[y], d[x] + p); d = s; } return d[b] === Infinity ? -1 : d[b]; }`,
} satisfies Ejercicio;
