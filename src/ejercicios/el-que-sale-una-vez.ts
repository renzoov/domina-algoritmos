import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'unico', plantilla: 'def unico(numeros):\n    # Todos los números salen tres veces, menos uno, que sale una. ¿Cuál es? Todos son positivos y menores que 2³⁰\n    return -1\n' },
    javascript: { funcion: 'unico', plantilla: 'function unico(numeros) {\n  // Todos los números salen tres veces, menos uno, que sale una. ¿Cuál es? Todos son positivos y menores que 2³⁰\n  return -1;\n}\n' },
    typescript: { funcion: 'unico', plantilla: 'function unico(numeros: number[]): number {\n  // Todos los números salen tres veces, menos uno, que sale una. ¿Cuál es? Todos son positivos y menores que 2³⁰\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro números", argumentos: [[2, 2, 3, 2]], espera: 3 },
    { nombre: "Siete", argumentos: [[7, 1, 7, 9, 1, 7, 1]], espera: 9 },
    { nombre: "Uno", argumentos: [[42]], espera: 42 },
    { nombre: "Grandes", argumentos: [[1000000000, 5, 5, 1000000000, 5, 123456789, 1000000000]], espera: 123456789 },
  ],
  solucion: `function unico(n) { let r = 0; for (let k = 0; k < 30; k++) { let c = 0; for (const x of n) c += x >> k & 1; if (c % 3) r |= 1 << k; } return r; }`,
} satisfies Ejercicio;
