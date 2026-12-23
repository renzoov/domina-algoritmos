import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'primera_mala', plantilla: 'def primera_mala(versiones):\n    # false es buena y true es mala. Desde la primera mala, todas lo son. Devuelve su posición, o -1 si no hay\n    return -1\n' },
    javascript: { funcion: 'primeraMala', plantilla: 'function primeraMala(versiones) {\n  // false es buena y true es mala. Desde la primera mala, todas lo son. Devuelve su posición, o -1 si no hay\n  return -1;\n}\n' },
    typescript: { funcion: 'primeraMala', plantilla: 'function primeraMala(versiones: boolean[]): number {\n  // false es buena y true es mala. Desde la primera mala, todas lo son. Devuelve su posición, o -1 si no hay\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Falla la cuarta", argumentos: [[false, false, false, true, true]], espera: 3 },
    { nombre: "Todas malas", argumentos: [[true, true]], espera: 0 },
    { nombre: "Todas buenas", argumentos: [[false, false, false]], espera: -1 },
    { nombre: "Solo la última", argumentos: [[false, false, true]], espera: 2 },
    { nombre: "Sin versiones", argumentos: [[]], espera: -1 },
  ],
  solucion: `function primeraMala(v) { let i = 0, d = v.length - 1; while (i <= d) { const m = (i + d) >> 1; if (!v[m]) i = m + 1; else d = m - 1; } return i < v.length ? i : -1; }`,
} satisfies Ejercicio;
