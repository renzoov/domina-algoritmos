import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'repetidos', plantilla: 'def repetidos(texto, k):\n    # Los trozos de k letras seguidas que salen más de una vez, sin repetir y en orden alfabético\n    return []\n' },
    javascript: { funcion: 'repetidos', plantilla: 'function repetidos(texto, k) {\n  // Los trozos de k letras seguidas que salen más de una vez, sin repetir y en orden alfabético\n  return [];\n}\n' },
    typescript: { funcion: 'repetidos', plantilla: 'function repetidos(texto: string, k: number): string[] {\n  // Los trozos de k letras seguidas que salen más de una vez, sin repetir y en orden alfabético\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "ADN", argumentos: ["ACGTACGT", 4], espera: ["ACGT"] },
    { nombre: "Se pisan", argumentos: ["aaaa", 2], espera: ["aa"] },
    { nombre: "Varios", argumentos: ["banana", 2], espera: ["an", "na"] },
    { nombre: "Ninguno", argumentos: ["sol", 2], espera: [] },
  ],
  solucion: `function repetidos(t, k) { const v = {}; for (let i = 0; i + k <= t.length; i++) { const s = t.slice(i, i + k); v[s] = (v[s] ?? 0) + 1; } return Object.keys(v).filter((s) => v[s] > 1).sort(); }`,
} satisfies Ejercicio;
