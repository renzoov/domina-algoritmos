import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'vale', plantilla: 'def vale(distancias, recorrido, limite):\n    # Alguien dice que tiene un recorrido que pasa una vez por cada ciudad, vuelve a la primera y mide como mucho «limite». distancias[a][b] es lo que hay de a hasta b. ¿Es verdad?\n    return None\n' },
    javascript: { funcion: 'vale', plantilla: 'function vale(distancias, recorrido, limite) {\n  // Alguien dice que tiene un recorrido que pasa una vez por cada ciudad, vuelve a la primera y mide como mucho «limite». distancias[a][b] es lo que hay de a hasta b. ¿Es verdad?\n  return null;\n}\n' },
    typescript: { funcion: 'vale', plantilla: 'function vale(distancias: number[][], recorrido: number[], limite: number): boolean {\n  // Alguien dice que tiene un recorrido que pasa una vez por cada ciudad, vuelve a la primera y mide como mucho «limite». distancias[a][b] es lo que hay de a hasta b. ¿Es verdad?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Vale", argumentos: [[[0, 2, 9], [2, 0, 4], [9, 4, 0]], [0, 1, 2], 15], espera: true },
    { nombre: "Se pasa por uno", argumentos: [[[0, 2, 9], [2, 0, 4], [9, 4, 0]], [1, 2, 0], 14], espera: false },
    { nombre: "Repite ciudad", argumentos: [[[0, 2, 9], [2, 0, 4], [9, 4, 0]], [0, 1, 1], 100], espera: false },
    { nombre: "Se deja una", argumentos: [[[0, 2, 9], [2, 0, 4], [9, 4, 0]], [0, 1], 100], espera: false },
  ],
  solucion: `function vale(d, r, l) { return r.length === d.length && new Set(r).size === d.length && r.reduce((s, x, i) => s + d[r[(i + r.length - 1) % r.length]][x], 0) <= l; }`,
} satisfies Ejercicio;
