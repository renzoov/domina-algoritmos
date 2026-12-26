import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'opciones', plantilla: 'def opciones(filas, f, c):\n    # Un sudoku de 4 por 4, con cuadros de 2 por 2 y puntos en las casillas vacías. Devuelve, de menor a mayor, los números del 1 al 4 que caben en la fila f y la columna c.\n    return []\n' },
    javascript: { funcion: 'opciones', plantilla: 'function opciones(filas, f, c) {\n  // Un sudoku de 4 por 4, con cuadros de 2 por 2 y puntos en las casillas vacías. Devuelve, de menor a mayor, los números del 1 al 4 que caben en la fila f y la columna c.\n  return [];\n}\n' },
    typescript: { funcion: 'opciones', plantilla: 'function opciones(filas: string[], f: number, c: number): number[] {\n  // Un sudoku de 4 por 4, con cuadros de 2 por 2 y puntos en las casillas vacías. Devuelve, de menor a mayor, los números del 1 al 4 que caben en la fila f y la columna c.\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "queda uno", argumentos: [["12..","3...","....","...."],1,1], espera: [4] },
    { nombre: "tablero vacío", argumentos: [["....","....","....","...."],2,3], espera: [1,2,3,4] },
    { nombre: "ninguno", argumentos: [["123.","....","...4","...."],0,3], espera: [] },
    { nombre: "manda el cuadro", argumentos: [["....","....","...1","..2."],2,2], espera: [3,4] },
  ],
  solucion: `function opciones(filas, f, c) { const f0 = f - (f % 2), c0 = c - (c % 2), sale = []; for (let x = 1; x <= 4; x++) { const s = String(x); let bien = true; for (let k = 0; k < 4; k++) if (filas[f][k] === s || filas[k][c] === s || filas[f0 + Math.floor(k / 2)][c0 + (k % 2)] === s) bien = false; if (bien) sale.push(x); } return sale; }`,
} satisfies Ejercicio;
