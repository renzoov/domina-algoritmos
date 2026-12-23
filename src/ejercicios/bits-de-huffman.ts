import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'bits', plantilla: 'def bits(texto):\n    # ¿Cuántos bits ocupa el texto con códigos de Huffman? Si solo hay una letra distinta, cada una ocupa 1 bit\n    return 0\n' },
    javascript: { funcion: 'bits', plantilla: 'function bits(texto) {\n  // ¿Cuántos bits ocupa el texto con códigos de Huffman? Si solo hay una letra distinta, cada una ocupa 1 bit\n  return 0;\n}\n' },
    typescript: { funcion: 'bits', plantilla: 'function bits(texto: string): number {\n  // ¿Cuántos bits ocupa el texto con códigos de Huffman? Si solo hay una letra distinta, cada una ocupa 1 bit\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Con repeticiones", argumentos: ["abracadabra"], espera: 23 },
    { nombre: "Dos letras", argumentos: ["aab"], espera: 3 },
    { nombre: "Una sola letra", argumentos: ["zzzz"], espera: 4 },
    { nombre: "Vacío", argumentos: [""], espera: 0 },
    { nombre: "Todas distintas", argumentos: ["abcd"], espera: 8 },
  ],
  solucion: `function bits(t) { const m = {}; for (const c of t) m[c] = (m[c] ?? 0) + 1; const g = Object.values(m); if (g.length < 2) return t.length; let s = 0; while (g.length > 1) { g.sort((a, b) => a - b); const n = g.shift() + g.shift(); s += n; g.push(n); } return s; }`,
} satisfies Ejercicio;
