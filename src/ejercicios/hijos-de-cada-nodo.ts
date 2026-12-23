import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hijos_de', plantilla: 'def hijos_de(padres):\n    # padres[i] es el padre del nodo i, y -1 si es la raíz. Devuelve, para cada nodo, la lista de sus hijos\n    return []\n' },
    javascript: { funcion: 'hijosDe', plantilla: 'function hijosDe(padres) {\n  // padres[i] es el padre del nodo i, y -1 si es la raíz. Devuelve, para cada nodo, la lista de sus hijos\n  return [];\n}\n' },
    typescript: { funcion: 'hijosDe', plantilla: 'function hijosDe(padres: number[]): number[][] {\n  // padres[i] es el padre del nodo i, y -1 si es la raíz. Devuelve, para cada nodo, la lista de sus hijos\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Seis nodos", argumentos: [[-1, 0, 0, 1, 1, 2]], espera: [[1, 2], [3, 4], [5], [], [], []] },
    { nombre: "La raíz es el último", argumentos: [[2, 2, -1]], espera: [[], [], [0, 1]] },
    { nombre: "En fila", argumentos: [[-1, 0, 1]], espera: [[1], [2], []] },
    { nombre: "Solo la raíz", argumentos: [[-1]], espera: [[]] },
  ],
  solucion: `function hijosDe(p) { const r = p.map(() => []); p.forEach((x, i) => { if (x >= 0) r[x].push(i); }); return r; }`,
} satisfies Ejercicio;
