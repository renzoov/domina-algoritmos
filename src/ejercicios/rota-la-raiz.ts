import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'rota_derecha', plantilla: 'def rota_derecha(izq, der, raiz):\n    # izq[i] y der[i] son los hijos del nodo i, o -1. Rota la raíz a la derecha y devuelve el preorden. Si no tiene hijo izquierdo, no rotes\n    return []\n' },
    javascript: { funcion: 'rotaDerecha', plantilla: 'function rotaDerecha(izq, der, raiz) {\n  // izq[i] y der[i] son los hijos del nodo i, o -1. Rota la raíz a la derecha y devuelve el preorden. Si no tiene hijo izquierdo, no rotes\n  return [];\n}\n' },
    typescript: { funcion: 'rotaDerecha', plantilla: 'function rotaDerecha(izq: number[], der: number[], raiz: number): number[] {\n  // izq[i] y der[i] son los hijos del nodo i, o -1. Rota la raíz a la derecha y devuelve el preorden. Si no tiene hijo izquierdo, no rotes\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Con el del medio", argumentos: [[1, 3, -1, -1, -1], [2, 4, -1, -1, -1], 0], espera: [1, 3, 0, 4, 2] },
    { nombre: "Sin el del medio", argumentos: [[1, 2, -1], [-1, -1, -1], 0], espera: [1, 2, 0] },
    { nombre: "No se puede", argumentos: [[-1, -1], [1, -1], 0], espera: [0, 1] },
    { nombre: "Un solo nodo", argumentos: [[-1], [-1], 0], espera: [0] },
  ],
  solucion: `function rotaDerecha(i, d, r) { const s = i[r]; if (s !== -1) { i[r] = d[s]; d[s] = r; r = s; } const p = (n) => n === -1 ? [] : [n, ...p(i[n]), ...p(d[n])]; return p(r); }`,
} satisfies Ejercicio;
