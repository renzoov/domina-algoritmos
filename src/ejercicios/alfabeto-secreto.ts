import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'alfabeto', plantilla: 'def alfabeto(palabras):\n    # Las palabras están ordenadas según un alfabeto desconocido. Devuelve sus letras en orden, juntas en un texto. Si es imposible, un texto vacío. En las pruebas nunca hay dos respuestas válidas\n    return ""\n' },
    javascript: { funcion: 'alfabeto', plantilla: 'function alfabeto(palabras) {\n  // Las palabras están ordenadas según un alfabeto desconocido. Devuelve sus letras en orden, juntas en un texto. Si es imposible, un texto vacío. En las pruebas nunca hay dos respuestas válidas\n  return "";\n}\n' },
    typescript: { funcion: 'alfabeto', plantilla: 'function alfabeto(palabras: string[]): string {\n  // Las palabras están ordenadas según un alfabeto desconocido. Devuelve sus letras en orden, juntas en un texto. Si es imposible, un texto vacío. En las pruebas nunca hay dos respuestas válidas\n  return "";\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco letras", argumentos: [["wrt", "wrf", "er", "ett", "rftt"]], espera: "wertf" },
    { nombre: "Dos letras", argumentos: [["z", "x"]], espera: "zx" },
    { nombre: "Se contradice", argumentos: [["z", "x", "z"]], espera: "" },
    { nombre: "El prefijo va antes", argumentos: [["ab", "a"]], espera: "" },
    { nombre: "Una sola letra", argumentos: [["a", "aa"]], espera: "a" },
  ],
  solucion: `function alfabeto(ps) { const n = new Map(); for (const p of ps) for (const c of p) n.set(c, new Set()); for (let i = 1; i < ps.length; i++) { const a = ps[i - 1], b = ps[i]; let j = 0; while (j < a.length && j < b.length && a[j] === b[j]) j++; if (j === b.length && a.length > b.length) return ''; if (j < a.length && j < b.length) n.get(a[j]).add(b[j]); } let r = ''; while (r.length < n.size) { const x = [...n.keys()].find((c) => !r.includes(c) && [...n].every(([k, v]) => r.includes(k) || !v.has(c))); if (!x) return ''; r += x; } return r; }`,
} satisfies Ejercicio;
