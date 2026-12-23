import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'caminos', plantilla: 'def caminos(vecinos, fin):\n    # Un grafo dirigido SIN ciclos. Todos los caminos del 0 a «fin», probando los vecinos en el orden en que vienen\n    return []\n' },
    javascript: { funcion: 'caminos', plantilla: 'function caminos(vecinos, fin) {\n  // Un grafo dirigido SIN ciclos. Todos los caminos del 0 a «fin», probando los vecinos en el orden en que vienen\n  return [];\n}\n' },
    typescript: { funcion: 'caminos', plantilla: 'function caminos(vecinos: number[][], fin: number): number[][] {\n  // Un grafo dirigido SIN ciclos. Todos los caminos del 0 a «fin», probando los vecinos en el orden en que vienen\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Un rombo", argumentos: [[[1, 2], [3], [3], []], 3], espera: [[0, 1, 3], [0, 2, 3]] },
    { nombre: "Tres caminos", argumentos: [[[1, 2, 3], [3], [1], []], 3], espera: [[0, 1, 3], [0, 2, 1, 3], [0, 3]] },
    { nombre: "No se llega", argumentos: [[[1], [], []], 2], espera: [] },
  ],
  solucion: `function caminos(r, fin) { const s = [], b = (x, c) => { if (x === fin) { s.push(c); return; } for (const y of r[x]) b(y, [...c, y]); }; b(0, [0]); return s; }`,
} satisfies Ejercicio;
