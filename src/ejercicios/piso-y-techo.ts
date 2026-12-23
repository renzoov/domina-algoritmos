import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'piso_y_techo', plantilla: 'def piso_y_techo(orden, x):\n    # La lista está en orden. Devuelve [piso, techo]: el mayor valor que sea menor o igual que x, y el menor que sea mayor o igual. null si no hay\n    return [None, None]\n' },
    javascript: { funcion: 'pisoYTecho', plantilla: 'function pisoYTecho(orden, x) {\n  // La lista está en orden. Devuelve [piso, techo]: el mayor valor que sea menor o igual que x, y el menor que sea mayor o igual. null si no hay\n  return [null, null];\n}\n' },
    typescript: { funcion: 'pisoYTecho', plantilla: 'function pisoYTecho(orden: number[], x: number): (number | null)[] {\n  // La lista está en orden. Devuelve [piso, techo]: el mayor valor que sea menor o igual que x, y el menor que sea mayor o igual. null si no hay\n  return [null, null];\n}\n' },
  },
  pruebas: [
    { nombre: "Entre dos", argumentos: [[1, 3, 6, 8, 10], 7], espera: [6, 8] },
    { nombre: "Está", argumentos: [[1, 3, 6, 8, 10], 6], espera: [6, 6] },
    { nombre: "Menor que todos", argumentos: [[1, 3], 0], espera: [null, 1] },
    { nombre: "Mayor que todos", argumentos: [[1, 3], 9], espera: [3, null] },
    { nombre: "Vacía", argumentos: [[], 5], espera: [null, null] },
  ],
  solucion: `function pisoYTecho(o, x) { let a = 0, b = o.length; while (a < b) { const m = (a + b) >> 1; if (o[m] >= x) b = m; else a = m + 1; } const t = a < o.length ? o[a] : null; return [t === x ? x : a > 0 ? o[a - 1] : null, t]; }`,
} satisfies Ejercicio;
