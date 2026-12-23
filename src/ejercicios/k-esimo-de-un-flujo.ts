import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'kesimos', plantilla: 'def kesimos(datos, k):\n    # Los números llegan de uno en uno. Después de cada uno, ¿cuál es el k-ésimo mayor hasta ahora? null si todavía no hay k\n    return []\n' },
    javascript: { funcion: 'kesimos', plantilla: 'function kesimos(datos, k) {\n  // Los números llegan de uno en uno. Después de cada uno, ¿cuál es el k-ésimo mayor hasta ahora? null si todavía no hay k\n  return [];\n}\n' },
    typescript: { funcion: 'kesimos', plantilla: 'function kesimos(datos: number[], k: number): (number | null)[] {\n  // Los números llegan de uno en uno. Después de cada uno, ¿cuál es el k-ésimo mayor hasta ahora? null si todavía no hay k\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "El tercero", argumentos: [[4, 5, 8, 2, 10, 9], 3], espera: [null, null, 4, 4, 5, 8] },
    { nombre: "El primero", argumentos: [[3, 1, 7], 1], espera: [3, 3, 7] },
    { nombre: "Con repetidos", argumentos: [[5, 5, 5], 2], espera: [null, 5, 5] },
    { nombre: "Nunca hay k", argumentos: [[1, 2], 5], espera: [null, null] },
  ],
  solucion: `function kesimos(xs, k) { const m = []; return xs.map((x) => { m.push(x); m.sort((a, b) => a - b); if (m.length > k) m.shift(); return m.length === k ? m[0] : null; }); }`,
} satisfies Ejercicio;
