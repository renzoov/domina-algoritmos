import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tandas', plantilla: 'def tandas(n, flechas):\n    # [a, b] quiere decir que a va antes que b. Agrupa las tareas en tandas: en cada una, todas las que ya se pueden hacer, de menor a mayor. No hay círculos\n    return []\n' },
    javascript: { funcion: 'tandas', plantilla: 'function tandas(n, flechas) {\n  // [a, b] quiere decir que a va antes que b. Agrupa las tareas en tandas: en cada una, todas las que ya se pueden hacer, de menor a mayor. No hay círculos\n  return [];\n}\n' },
    typescript: { funcion: 'tandas', plantilla: 'function tandas(n: number, flechas: number[][]): number[][] {\n  // [a, b] quiere decir que a va antes que b. Agrupa las tareas en tandas: en cada una, todas las que ya se pueden hacer, de menor a mayor. No hay círculos\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro tandas", argumentos: [6, [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]]], espera: [[0, 1], [2, 3], [4], [5]] },
    { nombre: "Una tanda", argumentos: [3, []], espera: [[0, 1, 2]] },
    { nombre: "Una detrás de otra", argumentos: [3, [[2, 1], [1, 0]]], espera: [[2], [1], [0]] },
  ],
  solucion: `function tandas(n, fs) { const h = new Set(), r = []; while (h.size < n) { const t = []; for (let i = 0; i < n; i++) if (!h.has(i) && fs.every(([a, b]) => b !== i || h.has(a))) t.push(i); t.forEach((x) => h.add(x)); r.push(t); } return r; }`,
} satisfies Ejercicio;
