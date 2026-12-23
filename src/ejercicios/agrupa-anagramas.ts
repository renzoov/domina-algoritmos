import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'agrupar', plantilla: 'def agrupar(palabras):\n    # Junta las palabras que tienen las mismas letras. Los grupos y las palabras, en orden de aparición\n    return [palabras]\n' },
    javascript: { funcion: 'agrupar', plantilla: 'function agrupar(palabras) {\n  // Junta las palabras que tienen las mismas letras. Los grupos y las palabras, en orden de aparición\n  return [palabras];\n}\n' },
    typescript: { funcion: 'agrupar', plantilla: 'function agrupar(palabras: string[]): string[][] {\n  // Junta las palabras que tienen las mismas letras. Los grupos y las palabras, en orden de aparición\n  return [palabras];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres grupos", argumentos: [["amor", "sol", "roma", "ramo", "mar"]], espera: [["amor", "roma", "ramo"], ["sol"], ["mar"]] },
    { nombre: "Letras repetidas", argumentos: [["aab", "ab", "aba"]], espera: [["aab", "aba"], ["ab"]] },
    { nombre: "Todas iguales", argumentos: [["a", "a"]], espera: [["a", "a"]] },
    { nombre: "Sin palabras", argumentos: [[]], espera: [] },
  ],
  solucion: `function agrupar(ps) { const m = new Map(); for (const p of ps) { const k = [...p].sort().join(''); if (!m.has(k)) m.set(k, []); m.get(k).push(p); } return [...m.values()]; }`,
} satisfies Ejercicio;
