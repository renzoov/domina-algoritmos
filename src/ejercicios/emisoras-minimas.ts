import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'emisoras_minimas', plantilla: 'def emisoras_minimas(barrios, emisoras):\n    # Los barrios van de 0 a barrios - 1. Cada emisora llega a unos cuantos. ¿Cuántas emisoras hacen falta, como mínimo, para llegar a todos? -1 si no se puede. Hay 12 emisoras como mucho\n    return None\n' },
    javascript: { funcion: 'emisorasMinimas', plantilla: 'function emisorasMinimas(barrios, emisoras) {\n  // Los barrios van de 0 a barrios - 1. Cada emisora llega a unos cuantos. ¿Cuántas emisoras hacen falta, como mínimo, para llegar a todos? -1 si no se puede. Hay 12 emisoras como mucho\n  return null;\n}\n' },
    typescript: { funcion: 'emisorasMinimas', plantilla: 'function emisorasMinimas(barrios: number, emisoras: number[][]): number {\n  // Los barrios van de 0 a barrios - 1. Cada emisora llega a unos cuantos. ¿Cuántas emisoras hacen falta, como mínimo, para llegar a todos? -1 si no se puede. Hay 12 emisoras como mucho\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos bastan", argumentos: [5, [[0, 1, 2], [2, 3], [3, 4], [1, 4]]], espera: 2 },
    { nombre: "La glotona se equivoca", argumentos: [6, [[0, 1, 2, 3], [0, 1, 4], [2, 3, 5]]], espera: 2 },
    { nombre: "No se puede", argumentos: [3, [[0], [1]]], espera: -1 },
    { nombre: "Una para todos", argumentos: [2, [[0], [0, 1]]], espera: 1 },
  ],
  solucion: `function emisorasMinimas(b, e) { let m = -1; for (let s = 0; s < 2 ** e.length; s++) { const g = e.filter((_, i) => (s >> i) & 1); if (new Set(g.flat()).size === b && (m < 0 || g.length < m)) m = g.length; } return m; }`,
} satisfies Ejercicio;
