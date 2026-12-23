import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'extremos', plantilla: 'def extremos(operaciones):\n    # Un número positivo entra y un 0 saca. Devuelve [frente, final] después de todo, o [-1, -1] si queda vacía\n    return operaciones\n' },
    javascript: { funcion: 'extremos', plantilla: 'function extremos(operaciones) {\n  // Un número positivo entra y un 0 saca. Devuelve [frente, final] después de todo, o [-1, -1] si queda vacía\n  return operaciones;\n}\n' },
    typescript: { funcion: 'extremos', plantilla: 'function extremos(operaciones: number[]): number[] {\n  // Un número positivo entra y un 0 saca. Devuelve [frente, final] después de todo, o [-1, -1] si queda vacía\n  return operaciones;\n}\n' },
  },
  pruebas: [
    { nombre: "Quedan dos", argumentos: [[7, 3, 9, 0]], espera: [3, 9] },
    { nombre: "Queda uno", argumentos: [[7, 3, 0]], espera: [3, 3] },
    { nombre: "Se vacía", argumentos: [[7, 0]], espera: [-1, -1] },
    { nombre: "Se vacía y vuelve a llenarse", argumentos: [[7, 0, 5, 6]], espera: [5, 6] },
    { nombre: "Sacar de más", argumentos: [[0, 0, 2]], espera: [2, 2] },
  ],
  solucion: `function extremos(o) { let f = null, u = null; for (const x of o) { if (x) { const n = { v: x, s: null }; if (u) u.s = n; else f = n; u = n; } else if (f) { f = f.s; if (!f) u = null; } } return f ? [f.v, u.v] : [-1, -1]; }`,
} satisfies Ejercicio;
