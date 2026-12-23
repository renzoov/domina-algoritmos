import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'solitarios', plantilla: 'def solitarios(numeros):\n    # Todos los números salen dos veces, menos dos, que salen una. ¿Cuáles son? De menor a mayor\n    return []\n' },
    javascript: { funcion: 'solitarios', plantilla: 'function solitarios(numeros) {\n  // Todos los números salen dos veces, menos dos, que salen una. ¿Cuáles son? De menor a mayor\n  return [];\n}\n' },
    typescript: { funcion: 'solitarios', plantilla: 'function solitarios(numeros: number[]): number[] {\n  // Todos los números salen dos veces, menos dos, que salen una. ¿Cuáles son? De menor a mayor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Seis números", argumentos: [[1, 2, 1, 3, 2, 5]], espera: [3, 5] },
    { nombre: "Solo dos", argumentos: [[9, 4]], espera: [4, 9] },
    { nombre: "Con el cero", argumentos: [[0, 7, 7, 6]], espera: [0, 6] },
    { nombre: "Mezclados", argumentos: [[8, 12, 8, 30, 21, 30, 12, 5]], espera: [5, 21] },
  ],
  solucion: `function solitarios(n) { const x = n.reduce((a, b) => a ^ b, 0), b = x & -x; let p = 0; for (const v of n) if (v & b) p ^= v; return [p, p ^ x].sort((a, c) => a - c); }`,
} satisfies Ejercicio;
