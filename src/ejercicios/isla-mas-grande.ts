import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mayor', plantilla: 'def mayor(mapa):\n    # «#» es tierra. ¿Cuántas casillas tiene la isla más grande? Las diagonales no unen\n    return 0\n' },
    javascript: { funcion: 'mayor', plantilla: 'function mayor(mapa) {\n  // «#» es tierra. ¿Cuántas casillas tiene la isla más grande? Las diagonales no unen\n  return 0;\n}\n' },
    typescript: { funcion: 'mayor', plantilla: 'function mayor(mapa: string[]): number {\n  // «#» es tierra. ¿Cuántas casillas tiene la isla más grande? Las diagonales no unen\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco islas", argumentos: [["##..#", "#...#", "..#..", "##.##"]], espera: 3 },
    { nombre: "Todo unido", argumentos: [["###", "#.#"]], espera: 5 },
    { nombre: "En diagonal", argumentos: [["#.", ".#"]], espera: 1 },
    { nombre: "Solo agua", argumentos: [["...", "..."]], espera: 0 },
  ],
  solucion: `function mayor(m) { const g = m.map((f) => [...f]), b = (f, c) => { if (!g[f] || g[f][c] !== '#') return 0; g[f][c] = '.'; return 1 + b(f - 1, c) + b(f + 1, c) + b(f, c - 1) + b(f, c + 1); }; let x = 0; g.forEach((f, i) => f.forEach((_, j) => { x = Math.max(x, b(i, j)); })); return x; }`,
} satisfies Ejercicio;
