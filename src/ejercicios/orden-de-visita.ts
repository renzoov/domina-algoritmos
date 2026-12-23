import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'visita', plantilla: 'def visita(vecinos, inicio):\n    # El orden en que la búsqueda en anchura visita los nodos. Mira los vecinos en el orden en que vienen\n    return []\n' },
    javascript: { funcion: 'visita', plantilla: 'function visita(vecinos, inicio) {\n  // El orden en que la búsqueda en anchura visita los nodos. Mira los vecinos en el orden en que vienen\n  return [];\n}\n' },
    typescript: { funcion: 'visita', plantilla: 'function visita(vecinos: number[][], inicio: number): number[] {\n  // El orden en que la búsqueda en anchura visita los nodos. Mira los vecinos en el orden en que vienen\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Siete nodos", argumentos: [[[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]], 0], espera: [0, 2, 4, 3, 1, 5, 6] },
    { nombre: "Un cuadrado", argumentos: [[[1, 3], [0, 2], [1, 3], [0, 2]], 0], espera: [0, 1, 3, 2] },
    { nombre: "Nodos sin alcanzar", argumentos: [[[1], [0], [3], [2]], 2], espera: [2, 3] },
    { nombre: "Solo uno", argumentos: [[[]], 0], espera: [0] },
  ],
  solucion: `function visita(r, s) { const v = new Set([s]), c = [s]; for (let i = 0; i < c.length; i++) for (const y of r[c[i]]) if (!v.has(y)) { v.add(y); c.push(y); } return c; }`,
} satisfies Ejercicio;
