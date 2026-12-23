import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'primera_posicion', plantilla: 'def primera_posicion(lista, objetivo):\n    # La lista está ordenada y puede tener repetidos.\n    # Devuelve la posición de la primera vez que aparece el objetivo, o -1. Hazlo por mitades\n    return None\n' },
    javascript: { funcion: 'primeraPosicion', plantilla: 'function primeraPosicion(lista, objetivo) {\n  // La lista está ordenada y puede tener repetidos.\n  // Devuelve la posición de la primera vez que aparece el objetivo, o -1. Hazlo por mitades\n  return null;\n}\n' },
    typescript: { funcion: 'primeraPosicion', plantilla: 'function primeraPosicion(lista: number[], objetivo: number): number | null {\n  // La lista está ordenada y puede tener repetidos.\n  // Devuelve la posición de la primera vez que aparece el objetivo, o -1. Hazlo por mitades\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: 'Con repetidos', argumentos: [[1, 3, 3, 3, 8], 3], espera: 1 },
    { nombre: 'Todos iguales', argumentos: [[5, 5, 5, 5], 5], espera: 0 },
    { nombre: 'No está', argumentos: [[1, 4, 9], 5], espera: -1 },
    { nombre: 'Mayor que todos', argumentos: [[1, 4], 7], espera: -1 },
    { nombre: 'El último', argumentos: [[1, 4, 9], 9], espera: 2 },
    { nombre: 'Lista vacía', argumentos: [[], 3], espera: -1 },
  ],
  solucion: 'function primeraPosicion(l, o) { let i = 0, d = l.length; while (i < d) { const m = Math.floor((i + d) / 2); if (l[m] < o) i = m + 1; else d = m; } return i < l.length && l[i] === o ? i : -1; }',
} satisfies Ejercicio;
