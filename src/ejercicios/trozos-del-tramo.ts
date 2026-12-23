import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'trozos', plantilla: 'def trozos(n, a, b):\n    # Un árbol de segmentos sobre n posiciones; al partir x a y, el medio es (x + y) ÷ 2 sin decimales. ¿Qué tramos [x, y] usa enteros la suma de a hasta b? De izquierda a derecha\n    return []\n' },
    javascript: { funcion: 'trozos', plantilla: 'function trozos(n, a, b) {\n  // Un árbol de segmentos sobre n posiciones; al partir x a y, el medio es (x + y) ÷ 2 sin decimales. ¿Qué tramos [x, y] usa enteros la suma de a hasta b? De izquierda a derecha\n  return [];\n}\n' },
    typescript: { funcion: 'trozos', plantilla: 'function trozos(n: number, a: number, b: number): number[][] {\n  // Un árbol de segmentos sobre n posiciones; al partir x a y, el medio es (x + y) ÷ 2 sin decimales. ¿Qué tramos [x, y] usa enteros la suma de a hasta b? De izquierda a derecha\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres trozos", argumentos: [8, 2, 6], espera: [[2, 3], [4, 5], [6, 6]] },
    { nombre: "Todo", argumentos: [8, 0, 7], espera: [[0, 7]] },
    { nombre: "Casi todo", argumentos: [8, 1, 7], espera: [[1, 1], [2, 3], [4, 7]] },
    { nombre: "Una posición", argumentos: [8, 5, 5], espera: [[5, 5]] },
    { nombre: "Seis posiciones", argumentos: [6, 1, 4], espera: [[1, 1], [2, 2], [3, 4]] },
  ],
  solucion: `function trozos(n, a, b) { const r = []; const v = (x, y) => { if (y < a || x > b) return; if (a <= x && y <= b) { r.push([x, y]); return; } const m = (x + y) >> 1; v(x, m); v(m + 1, y); }; v(0, n - 1); return r; }`,
} satisfies Ejercicio;
