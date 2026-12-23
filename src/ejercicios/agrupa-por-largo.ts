import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'por_largo', plantilla: 'def por_largo(palabras):\n    # Un grupo por cada largo, del más corto al más largo. Dentro de cada grupo, en orden de aparición\n    return [palabras]\n' },
    javascript: { funcion: 'porLargo', plantilla: 'function porLargo(palabras) {\n  // Un grupo por cada largo, del más corto al más largo. Dentro de cada grupo, en orden de aparición\n  return [palabras];\n}\n' },
    typescript: { funcion: 'porLargo', plantilla: 'function porLargo(palabras: string[]): string[][] {\n  // Un grupo por cada largo, del más corto al más largo. Dentro de cada grupo, en orden de aparición\n  return [palabras];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres largos", argumentos: [["sol", "a", "luna", "mar", "b"]], espera: [["a", "b"], ["sol", "mar"], ["luna"]] },
    { nombre: "Más de nueve letras", argumentos: [["abcdefghij", "ab"]], espera: [["ab"], ["abcdefghij"]] },
    { nombre: "Un solo grupo", argumentos: [["uno", "dos"]], espera: [["uno", "dos"]] },
    { nombre: "Sin palabras", argumentos: [[]], espera: [] },
  ],
  solucion: `function porLargo(ps) { const m = new Map(); for (const p of ps) { if (!m.has(p.length)) m.set(p.length, []); m.get(p.length).push(p); } return [...m].sort((a, b) => a[0] - b[0]).map((x) => x[1]); }`,
} satisfies Ejercicio;
