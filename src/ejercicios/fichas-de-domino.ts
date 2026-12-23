import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'fichas', plantilla: 'def fichas(tablero):\n    # Un tablero con huecos: . es una casilla libre y # una rota. ¿Cuántas fichas de dominó caben, como mucho? Cada una tapa dos casillas libres vecinas\n    return 0\n' },
    javascript: { funcion: 'fichas', plantilla: 'function fichas(tablero) {\n  // Un tablero con huecos: . es una casilla libre y # una rota. ¿Cuántas fichas de dominó caben, como mucho? Cada una tapa dos casillas libres vecinas\n  return 0;\n}\n' },
    typescript: { funcion: 'fichas', plantilla: 'function fichas(tablero: string[]): number {\n  // Un tablero con huecos: . es una casilla libre y # una rota. ¿Cuántas fichas de dominó caben, como mucho? Cada una tapa dos casillas libres vecinas\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos por dos", argumentos: [["..", ".."]], espera: 2 },
    { nombre: "Con un hueco en medio", argumentos: [["...", ".#.", "..."]], espera: 4 },
    { nombre: "Dos esquinas rotas", argumentos: [["#...", "....", "....", "...#"]], espera: 6 },
    { nombre: "En T", argumentos: [["...", "#.#"]], espera: 1 },
    { nombre: "Todo roto", argumentos: [["##"]], espera: 0 },
  ],
  solucion: `function fichas(b) { const d = new Map(), ok = (f, c) => b[f]?.[c] === '.', g = (f, c, v) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([x, y]) => { const a = f + x, e = c + y, k = a * 1000 + e; if (!ok(a, e) || v.has(k)) return false; v.add(k); if (!d.has(k) || g(...d.get(k), v)) { d.set(k, [f, c]); return true; } return false; }); let n = 0; b.forEach((s, f) => [...s].forEach((x, c) => { if (x === '.' && (f + c) % 2 === 0 && g(f, c, new Set())) n++; })); return n; }`,
} satisfies Ejercicio;
