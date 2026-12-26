import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tramo_parecido', plantilla: 'def tramo_parecido(numeros, limite):\n    # ¿Cuánto mide el tramo más largo en el que el mayor y el menor se llevan como mucho el límite?\n    return -1\n' },
    javascript: { funcion: 'tramoParecido', plantilla: 'function tramoParecido(numeros, limite) {\n  // ¿Cuánto mide el tramo más largo en el que el mayor y el menor se llevan como mucho el límite?\n  return -1;\n}\n' },
    typescript: { funcion: 'tramoParecido', plantilla: 'function tramoParecido(numeros: number[], limite: number): number {\n  // ¿Cuánto mide el tramo más largo en el que el mayor y el menor se llevan como mucho el límite?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [[8, 2, 4, 7, 5], 4], espera: 3 },
    { nombre: "Largo", argumentos: [[10, 1, 2, 4, 7, 2], 5], espera: 4 },
    { nombre: "Límite cero", argumentos: [[4, 4, 2, 2, 2], 0], espera: 3 },
    { nombre: "Todos", argumentos: [[1, 2, 3], 9], espera: 3 },
    { nombre: "Vacía", argumentos: [[], 3], espera: 0 },
  ],
  solucion: `function tramoParecido(x, l) { let b = 0; for (let i = 0; i < x.length; i++) { let a = x[i], m = x[i]; for (let j = i; j < x.length; j++) { a = Math.max(a, x[j]); m = Math.min(m, x[j]); if (a - m > l) break; b = Math.max(b, j - i + 1); } } return b; }`,
} satisfies Ejercicio;
