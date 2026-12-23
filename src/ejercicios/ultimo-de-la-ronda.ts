import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ultimo', plantilla: 'def ultimo(n, k):\n    # Personas de 1 a n en círculo; se cuenta de k en k desde la 1. Devuelve quién queda\n    return 0\n' },
    javascript: { funcion: 'ultimo', plantilla: 'function ultimo(n, k) {\n  // Personas de 1 a n en círculo; se cuenta de k en k desde la 1. Devuelve quién queda\n  return 0;\n}\n' },
    typescript: { funcion: 'ultimo', plantilla: 'function ultimo(n: number, k: number): number {\n  // Personas de 1 a n en círculo; se cuenta de k en k desde la 1. Devuelve quién queda\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Seis, de dos en dos", argumentos: [6, 2], espera: 5 },
    { nombre: "Seis, de tres en tres", argumentos: [6, 3], espera: 1 },
    { nombre: "Una sola", argumentos: [1, 5], espera: 1 },
    { nombre: "De uno en uno", argumentos: [4, 1], espera: 4 },
    { nombre: "Una vuelta más larga que el círculo", argumentos: [3, 7], espera: 3 },
  ],
  solucion: `function ultimo(n, k) { const s = Array.from({ length: n + 1 }, (_, i) => i + 1); s[n] = 1; let a = n, quedan = n; while (quedan > 1) { for (let i = 1; i < k; i++) a = s[a]; s[a] = s[s[a]]; quedan--; } return s[a]; }`,
} satisfies Ejercicio;
