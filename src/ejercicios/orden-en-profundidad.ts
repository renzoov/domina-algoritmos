import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'orden', plantilla: 'def orden(vecinos, inicio):\n    # El orden en que la búsqueda en profundidad visita los nodos. Prueba los vecinos en el orden en que vienen\n    return []\n' },
    javascript: { funcion: 'orden', plantilla: 'function orden(vecinos, inicio) {\n  // El orden en que la búsqueda en profundidad visita los nodos. Prueba los vecinos en el orden en que vienen\n  return [];\n}\n' },
    typescript: { funcion: 'orden', plantilla: 'function orden(vecinos: number[][], inicio: number): number[] {\n  // El orden en que la búsqueda en profundidad visita los nodos. Prueba los vecinos en el orden en que vienen\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Siete nodos", argumentos: [[[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]], 0], espera: [0, 2, 3, 4, 1, 6, 5] },
    { nombre: "Un cuadrado", argumentos: [[[1, 3], [0, 2], [1, 3], [0, 2]], 0], espera: [0, 1, 2, 3] },
    { nombre: "Una estrella", argumentos: [[[2, 1, 3], [0], [0], [0]], 0], espera: [0, 2, 1, 3] },
    { nombre: "Solo uno", argumentos: [[[]], 0], espera: [0] },
  ],
  solucion: `function orden(r, s) { const v = new Set(), b = (x) => { v.add(x); for (const y of r[x]) if (!v.has(y)) b(y); }; b(s); return [...v]; }`,
} satisfies Ejercicio;
