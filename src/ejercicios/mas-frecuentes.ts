import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mas_frecuentes', plantilla: 'def mas_frecuentes(palabras, k):\n    # Devuelve las k palabras que más se repiten, de más a menos. En un empate, va antes la que apareció antes\n    return palabras\n' },
    javascript: { funcion: 'masFrecuentes', plantilla: 'function masFrecuentes(palabras, k) {\n  // Devuelve las k palabras que más se repiten, de más a menos. En un empate, va antes la que apareció antes\n  return palabras;\n}\n' },
    typescript: { funcion: 'masFrecuentes', plantilla: 'function masFrecuentes(palabras: string[], k: number): string[] {\n  // Devuelve las k palabras que más se repiten, de más a menos. En un empate, va antes la que apareció antes\n  return palabras;\n}\n' },
  },
  pruebas: [
    { nombre: "Las dos primeras", argumentos: [["sol", "mar", "sol", "luz", "mar", "sol"], 2], espera: ["sol", "mar"] },
    { nombre: "Empate", argumentos: [["b", "a", "a", "b", "c"], 2], espera: ["b", "a"] },
    { nombre: "Hay menos de k", argumentos: [["x", "x"], 5], espera: ["x"] },
    { nombre: "Sin palabras", argumentos: [[], 3], espera: [] },
  ],
  solucion: `function masFrecuentes(ps, k) { const m = new Map(); for (const p of ps) m.set(p, (m.get(p) ?? 0) + 1); return [...m].sort((a, b) => b[1] - a[1]).slice(0, k).map((x) => x[0]); }`,
} satisfies Ejercicio;
