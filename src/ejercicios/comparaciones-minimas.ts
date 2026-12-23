import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'minimas', plantilla: 'def minimas(n):\n    # Hay n × (n − 1) × … × 1 órdenes posibles. Cada comparación deja, como mucho, la mitad. ¿Cuántas hacen falta en el peor caso?\n    return 0\n' },
    javascript: { funcion: 'minimas', plantilla: 'function minimas(n) {\n  // Hay n × (n − 1) × … × 1 órdenes posibles. Cada comparación deja, como mucho, la mitad. ¿Cuántas hacen falta en el peor caso?\n  return 0;\n}\n' },
    typescript: { funcion: 'minimas', plantilla: 'function minimas(n: number): number {\n  // Hay n × (n − 1) × … × 1 órdenes posibles. Cada comparación deja, como mucho, la mitad. ¿Cuántas hacen falta en el peor caso?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Uno", argumentos: [1], espera: 0 },
    { nombre: "Dos", argumentos: [2], espera: 1 },
    { nombre: "Tres", argumentos: [3], espera: 3 },
    { nombre: "Cinco", argumentos: [5], espera: 7 },
    { nombre: "Diez", argumentos: [10], espera: 22 },
  ],
  solucion: `function minimas(n) { let o = 1; for (let i = 2; i <= n; i++) o *= i; let k = 0; while (o > 1) { o /= 2; k++; } return k; }`,
} satisfies Ejercicio;
