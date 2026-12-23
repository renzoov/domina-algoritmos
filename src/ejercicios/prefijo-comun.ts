import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'prefijo_comun', plantilla: 'def prefijo_comun(palabras):\n    # Devuelve el comienzo más largo que comparten todas las palabras\n    return "?"\n' },
    javascript: { funcion: 'prefijoComun', plantilla: 'function prefijoComun(palabras) {\n  // Devuelve el comienzo más largo que comparten todas las palabras\n  return "?";\n}\n' },
    typescript: { funcion: 'prefijoComun', plantilla: 'function prefijoComun(palabras: string[]): string {\n  // Devuelve el comienzo más largo que comparten todas las palabras\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Tres palabras", argumentos: [["casa", "casco", "castillo"]], espera: "cas" },
    { nombre: "Nada en común", argumentos: [["sol", "luna"]], espera: "" },
    { nombre: "Una contiene a otra", argumentos: [["mar", "marea", "marino"]], espera: "mar" },
    { nombre: "Una sola", argumentos: [["pan"]], espera: "pan" },
    { nombre: "Con una vacía", argumentos: [["pan", ""]], espera: "" },
    { nombre: "Ninguna palabra", argumentos: [[]], espera: "" },
  ],
  solucion: `function prefijoComun(p) { if (!p.length) return ''; let i = 0; while (i < p[0].length && p.every((x) => x[i] === p[0][i])) i++; return p[0].slice(0, i); }`,
} satisfies Ejercicio;
