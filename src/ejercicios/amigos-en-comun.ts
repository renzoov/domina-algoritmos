import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comunes', plantilla: 'def comunes(vecinos, a, b):\n    # La lista de amigos de cada persona. ¿Qué amigos tienen en común a y b? De menor a mayor\n    return []\n' },
    javascript: { funcion: 'comunes', plantilla: 'function comunes(vecinos, a, b) {\n  // La lista de amigos de cada persona. ¿Qué amigos tienen en común a y b? De menor a mayor\n  return [];\n}\n' },
    typescript: { funcion: 'comunes', plantilla: 'function comunes(vecinos: number[][], a: number, b: number): number[] {\n  // La lista de amigos de cada persona. ¿Qué amigos tienen en común a y b? De menor a mayor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Dos en común", argumentos: [[[1, 2, 3], [0, 2, 3], [0, 1], [0, 1]], 0, 1], espera: [2, 3] },
    { nombre: "Ninguno", argumentos: [[[1], [0], []], 0, 2], espera: [] },
    { nombre: "Listas desordenadas", argumentos: [[[3, 1], [0], [3], [2, 0]], 0, 2], espera: [3] },
  ],
  solucion: `function comunes(v, a, b) { const s = new Set(v[a]); return v[b].filter((x) => s.has(x)).sort((x, y) => x - y); }`,
} satisfies Ejercicio;
