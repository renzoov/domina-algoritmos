import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'a_distancia', plantilla: 'def a_distancia(vecinos, inicio, k):\n    # ¿Cuántos nodos están exactamente a k pasos del inicio, por el camino más corto?\n    return 0\n' },
    javascript: { funcion: 'aDistancia', plantilla: 'function aDistancia(vecinos, inicio, k) {\n  // ¿Cuántos nodos están exactamente a k pasos del inicio, por el camino más corto?\n  return 0;\n}\n' },
    typescript: { funcion: 'aDistancia', plantilla: 'function aDistancia(vecinos: number[][], inicio: number, k: number): number {\n  // ¿Cuántos nodos están exactamente a k pasos del inicio, por el camino más corto?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "A dos pasos", argumentos: [[[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]], 0, 2], espera: 2 },
    { nombre: "A cero pasos", argumentos: [[[1], [0]], 0, 0], espera: 1 },
    { nombre: "Demasiado lejos", argumentos: [[[1], [0]], 0, 5], espera: 0 },
    { nombre: "Un triángulo", argumentos: [[[1, 2], [0, 2], [0, 1]], 0, 2], espera: 0 },
  ],
  solucion: `function aDistancia(r, s, k) { const v = new Set([s]); let c = [s]; for (let i = 0; i < k; i++) { const n = []; for (const x of c) for (const y of r[x]) if (!v.has(y)) { v.add(y); n.push(y); } c = n; } return c.length; }`,
} satisfies Ejercicio;
