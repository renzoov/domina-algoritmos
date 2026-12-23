import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sale', plantilla: 'def sale(pesos, azar):\n    # Cada opción tiene un peso: con peso 3 sale el triple de veces que con peso 1. Te dan un número al azar, de 0 a la suma de los pesos menos 1. ¿Qué opción sale?\n    return -1\n' },
    javascript: { funcion: 'sale', plantilla: 'function sale(pesos, azar) {\n  // Cada opción tiene un peso: con peso 3 sale el triple de veces que con peso 1. Te dan un número al azar, de 0 a la suma de los pesos menos 1. ¿Qué opción sale?\n  return -1;\n}\n' },
    typescript: { funcion: 'sale', plantilla: 'function sale(pesos: number[], azar: number): number {\n  // Cada opción tiene un peso: con peso 3 sale el triple de veces que con peso 1. Te dan un número al azar, de 0 a la suma de los pesos menos 1. ¿Qué opción sale?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Primera", argumentos: [[3, 1, 6], 2], espera: 0 },
    { nombre: "Justo después", argumentos: [[3, 1, 6], 3], espera: 1 },
    { nombre: "La grande", argumentos: [[3, 1, 6], 4], espera: 2 },
    { nombre: "La última", argumentos: [[3, 1, 6], 9], espera: 2 },
    { nombre: "Peso cero", argumentos: [[0, 5], 0], espera: 1 },
  ],
  solucion: `function sale(p, a) { let i = 0; while (a >= p[i]) a -= p[i++]; return i; }`,
} satisfies Ejercicio;
