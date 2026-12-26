import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'copia', plantilla: 'def copia(vecinos, inicio):\n    # Copia solo lo que se alcanza desde inicio. Los nodos de la copia se numeran 0, 1, 2… según se van viendo al recorrer en anchura, mirando los vecinos en su orden. Devuelve los vecinos de la copia\n    return None\n' },
    javascript: { funcion: 'copia', plantilla: 'function copia(vecinos, inicio) {\n  // Copia solo lo que se alcanza desde inicio. Los nodos de la copia se numeran 0, 1, 2… según se van viendo al recorrer en anchura, mirando los vecinos en su orden. Devuelve los vecinos de la copia\n  return null;\n}\n' },
    typescript: { funcion: 'copia', plantilla: 'function copia(vecinos: number[][], inicio: number): number[][] {\n  // Copia solo lo que se alcanza desde inicio. Los nodos de la copia se numeran 0, 1, 2… según se van viendo al recorrer en anchura, mirando los vecinos en su orden. Devuelve los vecinos de la copia\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Anillo desde el 2", argumentos: [[[1, 3], [0, 2], [1, 3], [0, 2]], 2], espera: [[1, 2], [3, 0], [3, 0], [1, 2]] },
    { nombre: "Se queda uno fuera", argumentos: [[[1], [0], [0]], 1], espera: [[1], [0]] },
    { nombre: "Solo", argumentos: [[[]], 0], espera: [[]] },
    { nombre: "Se señala a sí mismo", argumentos: [[[0, 1], []], 0], espera: [[0, 1], []] },
  ],
  solucion: `function copia(v, a) { const n = new Map([[a, 0]]), c = [a], r = []; for (const u of c) { r.push(v[u].map((w) => { if (!n.has(w)) { n.set(w, n.size); c.push(w); } return n.get(w); })); } return r; }`,
} satisfies Ejercicio;
