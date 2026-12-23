import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'potencia', plantilla: 'def potencia(base, n):\n    # Calcula base elevado a n partiendo n por la mitad. Devuelve el resultado y cuántas veces se llama la función, contando la de n = 0\n    return []\n' },
    javascript: { funcion: 'potencia', plantilla: 'function potencia(base, n) {\n  // Calcula base elevado a n partiendo n por la mitad. Devuelve el resultado y cuántas veces se llama la función, contando la de n = 0\n  return [];\n}\n' },
    typescript: { funcion: 'potencia', plantilla: 'function potencia(base: number, n: number): number[] {\n  // Calcula base elevado a n partiendo n por la mitad. Devuelve el resultado y cuántas veces se llama la función, contando la de n = 0\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres a la 13", argumentos: [3, 13], espera: [1594323, 5] },
    { nombre: "Dos a la 20", argumentos: [2, 20], espera: [1048576, 6] },
    { nombre: "A la cero", argumentos: [7, 0], espera: [1, 1] },
    { nombre: "A la uno", argumentos: [7, 1], espera: [7, 2] },
    { nombre: "Uno a la mil millones", argumentos: [1, 1000000000], espera: [1, 31] },
  ],
  solucion: `function potencia(b, n) { if (n === 0) return [1, 1]; const [m, k] = potencia(b, Math.floor(n / 2)); return [m * m * (n % 2 ? b : 1), k + 1]; }`,
} satisfies Ejercicio;
