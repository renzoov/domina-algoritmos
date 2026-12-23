import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'aviso', plantilla: 'def aviso(n, cables, inicio):\n    # Cables dirigidos [a, b, segundos]. Un aviso sale de «inicio» por todos los cables a la vez. ¿Cuándo lo ha recibido el último nodo? Si alguno no lo recibe, -1\n    return 0\n' },
    javascript: { funcion: 'aviso', plantilla: 'function aviso(n, cables, inicio) {\n  // Cables dirigidos [a, b, segundos]. Un aviso sale de «inicio» por todos los cables a la vez. ¿Cuándo lo ha recibido el último nodo? Si alguno no lo recibe, -1\n  return 0;\n}\n' },
    typescript: { funcion: 'aviso', plantilla: 'function aviso(n: number, cables: number[][], inicio: number): number {\n  // Cables dirigidos [a, b, segundos]. Un aviso sale de «inicio» por todos los cables a la vez. ¿Cuándo lo ha recibido el último nodo? Si alguno no lo recibe, -1\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro nodos", argumentos: [4, [[1, 0, 1], [1, 2, 1], [2, 3, 1]], 1], espera: 2 },
    { nombre: "Mejor con rodeo", argumentos: [3, [[0, 1, 9], [0, 2, 2], [2, 1, 3]], 0], espera: 5 },
    { nombre: "Uno se queda sin aviso", argumentos: [3, [[0, 1, 1]], 0], espera: -1 },
    { nombre: "Un nodo", argumentos: [1, [], 0], espera: 0 },
  ],
  solucion: `function aviso(n, as, s) { const d = Array(n).fill(Infinity), c = new Set(); d[s] = 0; while (c.size < n) { let x = -1; for (let i = 0; i < n; i++) if (!c.has(i) && (x < 0 || d[i] < d[x])) x = i; c.add(x); for (const [a, b, p] of as) if (a === x) d[b] = Math.min(d[b], d[x] + p); } const m = Math.max(...d); return m === Infinity ? -1 : m; }`,
} satisfies Ejercicio;
