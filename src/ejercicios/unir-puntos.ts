import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'costo', plantilla: 'def costo(puntos):\n    # Puntos [x, y]. Unir dos cuesta lo que hay entre ellos en horizontal más lo que hay en vertical. ¿Cuánto cuesta unirlos todos, como mínimo?\n    return 0\n' },
    javascript: { funcion: 'costo', plantilla: 'function costo(puntos) {\n  // Puntos [x, y]. Unir dos cuesta lo que hay entre ellos en horizontal más lo que hay en vertical. ¿Cuánto cuesta unirlos todos, como mínimo?\n  return 0;\n}\n' },
    typescript: { funcion: 'costo', plantilla: 'function costo(puntos: number[][]): number {\n  // Puntos [x, y]. Unir dos cuesta lo que hay entre ellos en horizontal más lo que hay en vertical. ¿Cuánto cuesta unirlos todos, como mínimo?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco puntos", argumentos: [[[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]], espera: 20 },
    { nombre: "En línea", argumentos: [[[0, 0], [5, 0], [2, 0]]], espera: 5 },
    { nombre: "Uno solo", argumentos: [[[3, 4]]], espera: 0 },
    { nombre: "Con negativos", argumentos: [[[3, 12], [-2, 5], [-4, 1]]], espera: 18 },
  ],
  solucion: `function costo(p) { const n = p.length, c = Array(n).fill(Infinity), f = new Set(p.keys()); c[0] = 0; let s = 0; while (f.size) { let x = -1; for (const i of f) if (x < 0 || c[i] < c[x]) x = i; f.delete(x); s += c[x]; for (const i of f) c[i] = Math.min(c[i], Math.abs(p[i][0] - p[x][0]) + Math.abs(p[i][1] - p[x][1])); } return s; }`,
} satisfies Ejercicio;
