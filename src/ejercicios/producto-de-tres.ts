import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'producto_de_tres', plantilla: 'def producto_de_tres(numeros):\n    # Multiplica tres números de la lista (de posiciones distintas). ¿Cuál es el mayor resultado posible? Hay al menos tres\n    return null\n' },
    javascript: { funcion: 'productoDeTres', plantilla: 'function productoDeTres(numeros) {\n  // Multiplica tres números de la lista (de posiciones distintas). ¿Cuál es el mayor resultado posible? Hay al menos tres\n  return NaN;\n}\n' },
    typescript: { funcion: 'productoDeTres', plantilla: 'function productoDeTres(numeros: number[]): number {\n  // Multiplica tres números de la lista (de posiciones distintas). ¿Cuál es el mayor resultado posible? Hay al menos tres\n  return NaN;\n}\n' },
  },
  pruebas: [
    { nombre: "Positivos", argumentos: [[1, 4, 3, 2]], espera: 24 },
    { nombre: "Dos negativos", argumentos: [[-10, -9, 1, 3, 2]], espera: 270 },
    { nombre: "Todos negativos", argumentos: [[-5, -1, -3, -2]], espera: -6 },
    { nombre: "Con cero", argumentos: [[0, -1, -2]], espera: 0 },
  ],
  solucion: `function productoDeTres(xs) { const o = xs.slice().sort((a, b) => a - b), n = o.length; return Math.max(o[n - 1] * o[n - 2] * o[n - 3], o[0] * o[1] * o[n - 1]); }`,
} satisfies Ejercicio;
