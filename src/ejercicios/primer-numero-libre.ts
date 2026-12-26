import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'primer_libre', plantilla: 'def primer_libre(numeros):\n    # ¿Cuál es el número entero más pequeño, desde el 1, que no está en la lista? No hay ningún orden, y puede haber negativos y repetidos\n    return -1\n' },
    javascript: { funcion: 'primerLibre', plantilla: 'function primerLibre(numeros) {\n  // ¿Cuál es el número entero más pequeño, desde el 1, que no está en la lista? No hay ningún orden, y puede haber negativos y repetidos\n  return -1;\n}\n' },
    typescript: { funcion: 'primerLibre', plantilla: 'function primerLibre(numeros: number[]): number {\n  // ¿Cuál es el número entero más pequeño, desde el 1, que no está en la lista? No hay ningún orden, y puede haber negativos y repetidos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [[3, 4, -1, 1]], espera: 2 },
    { nombre: "Seguidos", argumentos: [[1, 2, 3]], espera: 4 },
    { nombre: "Falta el uno", argumentos: [[7, 8, 9]], espera: 1 },
    { nombre: "Repetidos", argumentos: [[1, 1, 2, 2]], espera: 3 },
    { nombre: "Vacía", argumentos: [[]], espera: 1 },
  ],
  solucion: `function primerLibre(xs) { const s = new Set(xs); let i = 1; while (s.has(i)) i++; return i; }`,
} satisfies Ejercicio;
