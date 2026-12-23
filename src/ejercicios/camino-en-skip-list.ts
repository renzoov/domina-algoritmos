import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'camino', plantilla: 'def camino(niveles, x):\n    # Los niveles van de arriba abajo, cada uno ordenado. En cada nivel se avanza mientras el siguiente sea menor o igual que x, y después se baja. ¿En qué valores te vas parando?\n    return []\n' },
    javascript: { funcion: 'camino', plantilla: 'function camino(niveles, x) {\n  // Los niveles van de arriba abajo, cada uno ordenado. En cada nivel se avanza mientras el siguiente sea menor o igual que x, y después se baja. ¿En qué valores te vas parando?\n  return [];\n}\n' },
    typescript: { funcion: 'camino', plantilla: 'function camino(niveles: number[][], x: number): number[] {\n  // Los niveles van de arriba abajo, cada uno ordenado. En cada nivel se avanza mientras el siguiente sea menor o igual que x, y después se baja. ¿En qué valores te vas parando?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Aprovecha los atajos", argumentos: [[[19], [7, 19, 31], [3, 7, 12, 19, 26, 31]], 26], espera: [19, 26] },
    { nombre: "No sirve el de arriba", argumentos: [[[19], [7, 19, 31], [3, 7, 12, 19, 26, 31]], 12], espera: [7, 12] },
    { nombre: "No está", argumentos: [[[19], [7, 19, 31], [3, 7, 12, 19, 26, 31]], 28], espera: [19, 26] },
    { nombre: "Menor que todos", argumentos: [[[5], [2, 5]], 1], espera: [] },
    { nombre: "Un solo nivel", argumentos: [[[1, 2, 3]], 3], espera: [1, 2, 3] },
  ],
  solucion: `function camino(ns, x) { const r = []; let c = -Infinity; for (const n of ns) for (const v of n) if (v > c && v <= x) { r.push(v); c = v; } return r; }`,
} satisfies Ejercicio;
