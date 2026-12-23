import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'salir', plantilla: 'def salir(mapa):\n    # «S» es el inicio, «E» la salida, «#» un muro, «k» una llave y «P» una puerta que solo se cruza con la llave. ¿Pasos mínimos? Si no se puede, -1\n    return -1\n' },
    javascript: { funcion: 'salir', plantilla: 'function salir(mapa) {\n  // «S» es el inicio, «E» la salida, «#» un muro, «k» una llave y «P» una puerta que solo se cruza con la llave. ¿Pasos mínimos? Si no se puede, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'salir', plantilla: 'function salir(mapa: string[]): number {\n  // «S» es el inicio, «E» la salida, «#» un muro, «k» una llave y «P» una puerta que solo se cruza con la llave. ¿Pasos mínimos? Si no se puede, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Hay que volver", argumentos: [["k.S.PE"]], espera: 7 },
    { nombre: "Sin necesitarla", argumentos: [["S.E", "kP."]], espera: 2 },
    { nombre: "La llave, detrás", argumentos: [["S.PkE"]], espera: -1 },
    { nombre: "La puerta ataja", argumentos: [["S.P.E", "k#.#.", "....."]], espera: 6 },
  ],
  solucion: `function salir(m) { let a; m.forEach((f, i) => { const j = f.indexOf('S'); if (j >= 0) a = [i, j, 0, 0]; }); const v = new Set([a.slice(0, 3).join()]), c = [a]; for (const [f, k, l, d] of c) { if (m[f][k] === 'E') return d; for (const [x, y] of [[f - 1, k], [f + 1, k], [f, k - 1], [f, k + 1]]) { const t = m[x] && m[x][y]; if (!t || t === '#' || (t === 'P' && !l)) continue; const n = l || t === 'k' ? 1 : 0, s = [x, y, n].join(); if (!v.has(s)) { v.add(s); c.push([x, y, n, d + 1]); } } } return -1; }`,
} satisfies Ejercicio;
