import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ronda', plantilla: 'def ronda(dist, aristas):\n    # Un grafo dirigido con aristas [a, b, peso]. Repásalas UNA vez, en orden: si por a se llega a b con menos, cambia la distancia de b. 1000 quiere decir «no se sabe»\n    return []\n' },
    javascript: { funcion: 'ronda', plantilla: 'function ronda(dist, aristas) {\n  // Un grafo dirigido con aristas [a, b, peso]. Repásalas UNA vez, en orden: si por a se llega a b con menos, cambia la distancia de b. 1000 quiere decir «no se sabe»\n  return [];\n}\n' },
    typescript: { funcion: 'ronda', plantilla: 'function ronda(dist: number[], aristas: number[][]): number[] {\n  // Un grafo dirigido con aristas [a, b, peso]. Repásalas UNA vez, en orden: si por a se llega a b con menos, cambia la distancia de b. 1000 quiere decir «no se sabe»\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Dos mejoras y un cambio", argumentos: [[0, 1000, 1000], [[0, 1, 7], [0, 2, 3], [2, 1, 2]]], espera: [0, 5, 3] },
    { nombre: "El orden importa", argumentos: [[0, 1000, 1000], [[1, 2, 1], [0, 1, 4]]], espera: [0, 4, 1000] },
    { nombre: "Nada mejora", argumentos: [[0, 2, 3], [[0, 1, 5], [1, 2, 1]]], espera: [0, 2, 3] },
  ],
  solucion: `function ronda(d, as) { const r = [...d]; for (const [a, b, p] of as) if (r[a] < 1000 && r[a] + p < r[b]) r[b] = r[a] + p; return r; }`,
} satisfies Ejercicio;
