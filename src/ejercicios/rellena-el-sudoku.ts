import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sudoku', plantilla: 'def sudoku(tablero):\n    # Rellena un sudoku de 9 × 9. El 0 es una casilla vacía. Hay una sola solución\n    return []\n' },
    javascript: { funcion: 'sudoku', plantilla: 'function sudoku(tablero) {\n  // Rellena un sudoku de 9 × 9. El 0 es una casilla vacía. Hay una sola solución\n  return [];\n}\n' },
    typescript: { funcion: 'sudoku', plantilla: 'function sudoku(tablero: number[][]): number[][] {\n  // Rellena un sudoku de 9 × 9. El 0 es una casilla vacía. Hay una sola solución\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Un sudoku", argumentos: [[[5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],[8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],[0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]]], espera: [[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]] },
    { nombre: "Falta una casilla", argumentos: [[[0,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]]], espera: [[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]] },
  ],
  solucion: `function sudoku(t0) { const t = t0.map((f) => [...f]); const va = (k) => { if (k === 81) return true; const f = Math.floor(k / 9), c = k % 9; if (t[f][c]) return va(k + 1); for (let x = 1; x < 10; x++) { let ok = true; for (let i = 0; i < 9; i++) if (t[f][i] === x || t[i][c] === x || t[f - (f % 3) + Math.floor(i / 3)][c - (c % 3) + (i % 3)] === x) ok = false; if (!ok) continue; t[f][c] = x; if (va(k + 1)) return true; t[f][c] = 0; } return false; }; va(0); return t; }`,
} satisfies Ejercicio;
