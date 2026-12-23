import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'alcanza', plantilla: 'def alcanza(vecinos, inicio):\n    # Las flechas de un grafo dirigido. ¿A qué nodos se puede llegar desde el inicio, contándolo a él? De menor a mayor\n    return []\n' },
    javascript: { funcion: 'alcanza', plantilla: 'function alcanza(vecinos, inicio) {\n  // Las flechas de un grafo dirigido. ¿A qué nodos se puede llegar desde el inicio, contándolo a él? De menor a mayor\n  return [];\n}\n' },
    typescript: { funcion: 'alcanza', plantilla: 'function alcanza(vecinos: number[][], inicio: number): number[] {\n  // Las flechas de un grafo dirigido. ¿A qué nodos se puede llegar desde el inicio, contándolo a él? De menor a mayor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Con flechas", argumentos: [[[1], [2], [0], [0]], 0], espera: [0, 1, 2] },
    { nombre: "Desde fuera", argumentos: [[[1], [2], [0], [0]], 3], espera: [0, 1, 2, 3] },
    { nombre: "Sin salida", argumentos: [[[], [0]], 0], espera: [0] },
    { nombre: "Dos caminos", argumentos: [[[3, 2], [], [1], [1]], 0], espera: [0, 1, 2, 3] },
  ],
  solucion: `function alcanza(r, s) { const v = new Set(), b = (x) => { v.add(x); for (const y of r[x]) if (!v.has(y)) b(y); }; b(s); return [...v].sort((a, b) => a - b); }`,
} satisfies Ejercicio;
