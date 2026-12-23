import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'aplanar', plantilla: 'def aplanar(lista):\n    # Saca los números de una lista con listas dentro, en orden y sin recursión\n    return lista\n' },
    javascript: { funcion: 'aplanar', plantilla: 'function aplanar(lista) {\n  // Saca los números de una lista con listas dentro, en orden y sin recursión\n  return lista;\n}\n' },
    typescript: { funcion: 'aplanar', plantilla: 'function aplanar(lista: any[]): number[] {\n  // Saca los números de una lista con listas dentro, en orden y sin recursión\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos niveles", argumentos: [[1, [2, 3], 4]], espera: [1, 2, 3, 4] },
    { nombre: "Varios niveles", argumentos: [[[[1], 2], [3, [4, [5]]]]], espera: [1, 2, 3, 4, 5] },
    { nombre: "Con listas vacías", argumentos: [[[], 1, [[], 2]]], espera: [1, 2] },
    { nombre: "Ya estaba plana", argumentos: [[7, 8]], espera: [7, 8] },
    { nombre: "Vacía", argumentos: [[]], espera: [] },
  ],
  solucion: `function aplanar(l) { const p = [l], r = []; while (p.length) { const x = p.pop(); if (Array.isArray(x)) for (let i = x.length - 1; i >= 0; i--) p.push(x[i]); else r.push(x); } return r; }`,
} satisfies Ejercicio;
