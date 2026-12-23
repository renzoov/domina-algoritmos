import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'lagos', plantilla: 'def lagos(mapa):\n    # «#» es tierra y «.» agua. Un lago es agua que no toca el borde del mapa por ningún sitio. El agua se une en cuatro direcciones. ¿Cuántos lagos hay?\n    return 0\n' },
    javascript: { funcion: 'lagos', plantilla: 'function lagos(mapa) {\n  // «#» es tierra y «.» agua. Un lago es agua que no toca el borde del mapa por ningún sitio. El agua se une en cuatro direcciones. ¿Cuántos lagos hay?\n  return 0;\n}\n' },
    typescript: { funcion: 'lagos', plantilla: 'function lagos(mapa: string[]): number {\n  // «#» es tierra y «.» agua. Un lago es agua que no toca el borde del mapa por ningún sitio. El agua se une en cuatro direcciones. ¿Cuántos lagos hay?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos lagos", argumentos: [["######", "#.##.#", "#.##.#", "######"]], espera: 2 },
    { nombre: "Uno sale al mar", argumentos: [["#####", "#.#.#", "###.#"]], espera: 1 },
    { nombre: "En diagonal no se escapa", argumentos: [["##.", "#.#", "###"]], espera: 1 },
    { nombre: "Todo mar", argumentos: [["...", ".#.", "..."]], espera: 0 },
  ],
  solucion: `function lagos(m) { const g = m.map((f) => [...f]), H = g.length, W = g[0].length, b = (f, c) => { if (!g[f] || g[f][c] !== '.') return; g[f][c] = '#'; b(f - 1, c); b(f + 1, c); b(f, c - 1); b(f, c + 1); }; for (let i = 0; i < H; i++) { b(i, 0); b(i, W - 1); } for (let j = 0; j < W; j++) { b(0, j); b(H - 1, j); } let k = 0; g.forEach((f, i) => f.forEach((_, j) => { if (g[i][j] === '.') { k++; b(i, j); } })); return k; }`,
} satisfies Ejercicio;
