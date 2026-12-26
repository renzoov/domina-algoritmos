import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'bloque', plantilla: 'def bloque(texto):\n    # ¿Cuál es el trozo más corto que, repetido varias veces, forma el texto? Si no hay, el texto entero\n    return "?"\n' },
    javascript: { funcion: 'bloque', plantilla: 'function bloque(texto) {\n  // ¿Cuál es el trozo más corto que, repetido varias veces, forma el texto? Si no hay, el texto entero\n  return "?";\n}\n' },
    typescript: { funcion: 'bloque', plantilla: 'function bloque(texto: string): string {\n  // ¿Cuál es el trozo más corto que, repetido varias veces, forma el texto? Si no hay, el texto entero\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Tres veces", argumentos: ["abcabcabc"], espera: "abc" },
    { nombre: "Una letra", argumentos: ["aaaa"], espera: "a" },
    { nombre: "No se repite", argumentos: ["casa"], espera: "casa" },
    { nombre: "Casi", argumentos: ["ababa"], espera: "ababa" },
    { nombre: "Dos veces", argumentos: ["tictic"], espera: "tic" },
  ],
  solucion: `function bloque(t) { const b = [0]; for (let i = 1, k = 0; i < t.length; i++) { while (k && t[i] !== t[k]) k = b[k - 1]; if (t[i] === t[k]) k++; b[i] = k; } const p = t.length - b.at(-1); return t.length % p ? t : t.slice(0, p); }`,
} satisfies Ejercicio;
