import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'profundidad', plantilla: 'def profundidad(padres, nodo):\n    # padres[i] es el padre del nodo i, y -1 si es la raíz. ¿A cuántas ramas de la raíz está el nodo?\n    return 0\n' },
    javascript: { funcion: 'profundidad', plantilla: 'function profundidad(padres, nodo) {\n  // padres[i] es el padre del nodo i, y -1 si es la raíz. ¿A cuántas ramas de la raíz está el nodo?\n  return 0;\n}\n' },
    typescript: { funcion: 'profundidad', plantilla: 'function profundidad(padres: number[], nodo: number): number {\n  // padres[i] es el padre del nodo i, y -1 si es la raíz. ¿A cuántas ramas de la raíz está el nodo?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos ramas", argumentos: [[-1, 0, 0, 1, 1, 2], 4], espera: 2 },
    { nombre: "La raíz", argumentos: [[-1, 0, 0], 0], espera: 0 },
    { nombre: "En fila", argumentos: [[-1, 0, 1, 2], 3], espera: 3 },
    { nombre: "La raíz no es el 0", argumentos: [[1, -1, 0], 2], espera: 2 },
  ],
  solucion: `function profundidad(p, n) { let d = 0; while (p[n] !== -1) { n = p[n]; d++; } return d; }`,
} satisfies Ejercicio;
