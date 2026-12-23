import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'dos_equipos', plantilla: 'def dos_equipos(n, rivales):\n    # Hay n personas, y parejas que no se llevan bien. ¿Se pueden hacer dos equipos sin que dos rivales queden juntos?\n    return False\n' },
    javascript: { funcion: 'dosEquipos', plantilla: 'function dosEquipos(n, rivales) {\n  // Hay n personas, y parejas que no se llevan bien. ¿Se pueden hacer dos equipos sin que dos rivales queden juntos?\n  return false;\n}\n' },
    typescript: { funcion: 'dosEquipos', plantilla: 'function dosEquipos(n: number, rivales: number[][]): boolean {\n  // Hay n personas, y parejas que no se llevan bien. ¿Se pueden hacer dos equipos sin que dos rivales queden juntos?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Un cuadrado", argumentos: [4, [[0, 1], [1, 2], [2, 3], [3, 0]]], espera: true },
    { nombre: "Un triángulo", argumentos: [3, [[0, 1], [1, 2], [2, 0]]], espera: false },
    { nombre: "Dos trozos, uno malo", argumentos: [5, [[0, 1], [2, 3], [3, 4], [4, 2]]], espera: false },
    { nombre: "Sin rivales", argumentos: [3, []], espera: true },
  ],
  solucion: `function dosEquipos(n, rs) { const g = Array.from({ length: n }, () => []); for (const [a, b] of rs) { g[a].push(b); g[b].push(a); } const l = Array(n).fill(-1); for (let i = 0; i < n; i++) { if (l[i] >= 0) continue; l[i] = 0; const c = [i]; for (const x of c) for (const y of g[x]) { if (l[y] < 0) { l[y] = 1 - l[x]; c.push(y); } else if (l[y] === l[x]) return false; } } return true; }`,
} satisfies Ejercicio;
