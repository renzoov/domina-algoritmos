import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cima', plantilla: 'def cima(lista):\n    # La lista sube y después baja, sin vecinos iguales. Devuelve la posición del mayor\n    return 0\n' },
    javascript: { funcion: 'cima', plantilla: 'function cima(lista) {\n  // La lista sube y después baja, sin vecinos iguales. Devuelve la posición del mayor\n  return 0;\n}\n' },
    typescript: { funcion: 'cima', plantilla: 'function cima(lista: number[]): number {\n  // La lista sube y después baja, sin vecinos iguales. Devuelve la posición del mayor\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [[2, 5, 9, 14, 17, 11, 6]], espera: 4 },
    { nombre: "Solo sube", argumentos: [[1, 2, 3]], espera: 2 },
    { nombre: "Solo baja", argumentos: [[3, 2, 1]], espera: 0 },
    { nombre: "Dos", argumentos: [[4, 9]], espera: 1 },
    { nombre: "Uno", argumentos: [[8]], espera: 0 },
  ],
  solucion: `function cima(l) { let i = 0, d = l.length - 1; while (i < d) { const m = (i + d) >> 1; if (l[m] < l[m + 1]) i = m + 1; else d = m; } return i; }`,
} satisfies Ejercicio;
