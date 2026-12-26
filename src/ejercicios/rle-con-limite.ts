import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comprime', plantilla: 'def comprime(texto, maximo):\n    # Cuántas y cuál, como en la lección. Pero una racha no puede contar más de «maximo»: si es más larga, se parte\n    return "?"\n' },
    javascript: { funcion: 'comprime', plantilla: 'function comprime(texto, maximo) {\n  // Cuántas y cuál, como en la lección. Pero una racha no puede contar más de «maximo»: si es más larga, se parte\n  return "?";\n}\n' },
    typescript: { funcion: 'comprime', plantilla: 'function comprime(texto: string, maximo: number): string {\n  // Cuántas y cuál, como en la lección. Pero una racha no puede contar más de «maximo»: si es más larga, se parte\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Se parte", argumentos: ["aaaaab", 3], espera: "3a2a1b" },
    { nombre: "Cabe justa", argumentos: ["aaab", 3], espera: "3a1b" },
    { nombre: "Vacío", argumentos: ["", 9], espera: "" },
    { nombre: "Con uno", argumentos: ["aa", 1], espera: "1a1a" },
    { nombre: "Sin partir", argumentos: ["....##", 255], espera: "4.2#" },
  ],
  solucion: `function comprime(t, m) { let r = ''; for (let i = 0; i < t.length;) { let j = i; while (j < t.length && t[j] === t[i] && j - i < m) j++; r += (j - i) + t[i]; i = j; } return r; }`,
} satisfies Ejercicio;
