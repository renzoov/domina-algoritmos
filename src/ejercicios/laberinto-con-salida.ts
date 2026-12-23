import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'salir', plantilla: 'def salir(mapa):\n    # «S» es el inicio, «E» la salida y «#» un muro. ¿Cuántos pasos hacen falta, como mínimo? Si no se puede, -1\n    return -1\n' },
    javascript: { funcion: 'salir', plantilla: 'function salir(mapa) {\n  // «S» es el inicio, «E» la salida y «#» un muro. ¿Cuántos pasos hacen falta, como mínimo? Si no se puede, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'salir', plantilla: 'function salir(mapa: string[]): number {\n  // «S» es el inicio, «E» la salida y «#» un muro. ¿Cuántos pasos hacen falta, como mínimo? Si no se puede, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Con un muro", argumentos: [["S#E", ".#.", "..."]], espera: 6 },
    { nombre: "Al lado", argumentos: [["SE"]], espera: 1 },
    { nombre: "Encerrado", argumentos: [["S#E"]], espera: -1 },
    { nombre: "Grande", argumentos: [["#S...", "#.##.", "..#E.", ".....", "#.#.."]], espera: 6 },
  ],
  solucion: `function salir(m) { let a; m.forEach((f, i) => { const j = f.indexOf('S'); if (j >= 0) a = [i, j, 0]; }); const v = new Set([a[0] + ',' + a[1]]), c = [a]; for (const [f, k, d] of c) { if (m[f][k] === 'E') return d; for (const [x, y] of [[f - 1, k], [f + 1, k], [f, k - 1], [f, k + 1]]) if (m[x] && m[x][y] && m[x][y] !== '#' && !v.has(x + ',' + y)) { v.add(x + ',' + y); c.push([x, y, d + 1]); } } return -1; }`,
} satisfies Ejercicio;
