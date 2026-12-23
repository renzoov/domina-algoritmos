import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'existe', plantilla: 'def existe(sopa, palabra):\n    # ¿Se puede leer la palabra pasando de letra en letra por casillas vecinas (arriba, abajo, izquierda, derecha), sin pisar dos veces la misma?\n    return False\n' },
    javascript: { funcion: 'existe', plantilla: 'function existe(sopa, palabra) {\n  // ¿Se puede leer la palabra pasando de letra en letra por casillas vecinas (arriba, abajo, izquierda, derecha), sin pisar dos veces la misma?\n  return false;\n}\n' },
    typescript: { funcion: 'existe', plantilla: 'function existe(sopa: string[], palabra: string): boolean {\n  // ¿Se puede leer la palabra pasando de letra en letra por casillas vecinas (arriba, abajo, izquierda, derecha), sin pisar dos veces la misma?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Dando la vuelta", argumentos: [["ABCE", "SFCS", "ADEE"], "ABCCED"], espera: true },
    { nombre: "Tendría que repetir casilla", argumentos: [["ABCE", "SFCS", "ADEE"], "ABCB"], espera: false },
    { nombre: "Hay que deshacer", argumentos: [["AAB", "BAA", "CAA"], "AAABC"], espera: true },
    { nombre: "Una letra", argumentos: [["Z"], "Z"], espera: true },
    { nombre: "No está", argumentos: [["AB", "CD"], "AD"], espera: false },
  ],
  solucion: `function existe(s, p) { const t = s.map((f) => [...f]); const va = (f, c, k) => { if (k === p.length) return true; if (t[f]?.[c] !== p[k]) return false; t[f][c] = '#'; const r = va(f + 1, c, k + 1) || va(f - 1, c, k + 1) || va(f, c + 1, k + 1) || va(f, c - 1, k + 1); t[f][c] = p[k]; return r; }; return t.some((f, i) => f.some((_, j) => va(i, j, 0))); }`,
} satisfies Ejercicio;
