import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'posicion', plantilla: 'def posicion(inicio, pasos, total):\n    # Hay «total» puestos en círculo, numerados desde 0.\n    # Devuelve en cuál terminas. Si «pasos» es negativo, vas hacia atrás\n    return 0\n' },
    javascript: { funcion: 'posicion', plantilla: 'function posicion(inicio, pasos, total) {\n  // Hay «total» puestos en círculo, numerados desde 0.\n  // Devuelve en cuál terminas. Si «pasos» es negativo, vas hacia atrás\n  return 0;\n}\n' },
    typescript: { funcion: 'posicion', plantilla: 'function posicion(inicio: number, pasos: number, total: number): number {\n  // Hay «total» puestos en círculo, numerados desde 0.\n  // Devuelve en cuál terminas. Si «pasos» es negativo, vas hacia atrás\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: 'Sin dar la vuelta', argumentos: [1, 2, 7], espera: 3 },
    { nombre: 'Pasa del final', argumentos: [5, 4, 7], espera: 2 },
    { nombre: 'Varias vueltas', argumentos: [0, 23, 7], espera: 2 },
    { nombre: 'Hacia atrás', argumentos: [1, -3, 7], espera: 5 },
    { nombre: 'Muy hacia atrás', argumentos: [2, -30, 7], espera: 0 },
    { nombre: 'Vuelta exacta', argumentos: [3, 14, 7], espera: 3 },
  ],
  solucion: 'function posicion(inicio, pasos, total) { return (((inicio + pasos) % total) + total) % total; }',
} satisfies Ejercicio;
