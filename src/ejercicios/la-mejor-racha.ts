import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'rachas', plantilla: 'def rachas(hashes):\n    # Cada hash tiene 8 bits, escritos con 0 y 1. Los dos primeros dicen el grupo, del 0 al 3. En los otros seis, cuenta los ceros del principio y suma 1 (si son todos ceros, 7). Guarda el mayor de cada grupo; 0 si no llega ninguno\n    return None\n' },
    javascript: { funcion: 'rachas', plantilla: 'function rachas(hashes) {\n  // Cada hash tiene 8 bits, escritos con 0 y 1. Los dos primeros dicen el grupo, del 0 al 3. En los otros seis, cuenta los ceros del principio y suma 1 (si son todos ceros, 7). Guarda el mayor de cada grupo; 0 si no llega ninguno\n  return null;\n}\n' },
    typescript: { funcion: 'rachas', plantilla: 'function rachas(hashes: string[]): number[] {\n  // Cada hash tiene 8 bits, escritos con 0 y 1. Los dos primeros dicen el grupo, del 0 al 3. En los otros seis, cuenta los ceros del principio y suma 1 (si son todos ceros, 7). Guarda el mayor de cada grupo; 0 si no llega ninguno\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos grupos", argumentos: [["00010000", "00100000", "11000001"]], espera: [2, 0, 0, 6] },
    { nombre: "Todo ceros", argumentos: [["01000000"]], espera: [0, 7, 0, 0] },
    { nombre: "Repetidos", argumentos: [["10111111", "10111111"]], espera: [0, 0, 1, 0] },
    { nombre: "Ninguno", argumentos: [[]], espera: [0, 0, 0, 0] },
  ],
  solucion: `function rachas(hs) { const r = [0, 0, 0, 0]; for (const h of hs) { const g = parseInt(h.slice(0, 2), 2), i = h.slice(2).indexOf('1'); r[g] = Math.max(r[g], i < 0 ? 7 : i + 1); } return r; }`,
} satisfies Ejercicio;
