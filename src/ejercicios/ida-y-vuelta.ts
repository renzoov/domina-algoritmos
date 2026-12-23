import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'todos', plantilla: 'def todos(vecinos):\n    # Calles de un solo sentido. ¿Se puede ir de cualquier cruce a cualquier otro?\n    return False\n' },
    javascript: { funcion: 'todos', plantilla: 'function todos(vecinos) {\n  // Calles de un solo sentido. ¿Se puede ir de cualquier cruce a cualquier otro?\n  return false;\n}\n' },
    typescript: { funcion: 'todos', plantilla: 'function todos(vecinos: number[][]): boolean {\n  // Calles de un solo sentido. ¿Se puede ir de cualquier cruce a cualquier otro?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Un círculo", argumentos: [[[1], [2], [0]]], espera: true },
    { nombre: "Se va y no se vuelve", argumentos: [[[1], [2], []]], espera: false },
    { nombre: "Al 0 no se llega", argumentos: [[[1], [2], [1]]], espera: false },
    { nombre: "Dos círculos unidos", argumentos: [[[1], [0, 2], [3], [1]]], espera: true },
  ],
  solucion: `function todos(r) { const w = r.map(() => []); r.forEach((v, a) => v.forEach((b) => w[b].push(a))); const c = (g) => { const s = new Set([0]); for (const x of s) for (const y of g[x]) s.add(y); return s.size; }; return c(r) === r.length && c(w) === r.length; }`,
} satisfies Ejercicio;
