import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'recientes', plantilla: 'def recientes(visitas, k):\n    # Devuelve las últimas k páginas distintas, de la más reciente a la más antigua\n    return visitas\n' },
    javascript: { funcion: 'recientes', plantilla: 'function recientes(visitas, k) {\n  // Devuelve las últimas k páginas distintas, de la más reciente a la más antigua\n  return visitas;\n}\n' },
    typescript: { funcion: 'recientes', plantilla: 'function recientes(visitas: string[], k: number): string[] {\n  // Devuelve las últimas k páginas distintas, de la más reciente a la más antigua\n  return visitas;\n}\n' },
  },
  pruebas: [
    { nombre: "Una se repite", argumentos: [["a", "b", "c", "b", "d"], 3], espera: ["d", "b", "c"] },
    { nombre: "Hay menos de k", argumentos: [["a", "a"], 3], espera: ["a"] },
    { nombre: "Solo la última", argumentos: [["a", "b"], 1], espera: ["b"] },
    { nombre: "k es 0", argumentos: [["a"], 0], espera: [] },
    { nombre: "Sin visitas", argumentos: [[], 2], espera: [] },
  ],
  solucion: `function recientes(v, k) { const s = new Set(); for (let i = v.length - 1; i >= 0 && s.size < k; i--) s.add(v[i]); return [...s]; }`,
} satisfies Ejercicio;
