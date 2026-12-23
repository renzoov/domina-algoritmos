import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'minimos', plantilla: 'def minimos(operaciones):\n    # Un número positivo se pone y un 0 quita. Devuelve el mínimo de la pila después de cada operación, o -1 si está vacía\n    return operaciones\n' },
    javascript: { funcion: 'minimos', plantilla: 'function minimos(operaciones) {\n  // Un número positivo se pone y un 0 quita. Devuelve el mínimo de la pila después de cada operación, o -1 si está vacía\n  return operaciones;\n}\n' },
    typescript: { funcion: 'minimos', plantilla: 'function minimos(operaciones: number[]): number[] {\n  // Un número positivo se pone y un 0 quita. Devuelve el mínimo de la pila después de cada operación, o -1 si está vacía\n  return operaciones;\n}\n' },
  },
  pruebas: [
    { nombre: "Baja y vuelve a subir", argumentos: [[5, 7, 3, 0, 0]], espera: [5, 5, 3, 5, 5] },
    { nombre: "Mínimo repetido", argumentos: [[3, 3, 0]], espera: [3, 3, 3] },
    { nombre: "Queda vacía", argumentos: [[4, 0]], espera: [4, -1] },
    { nombre: "Quitar de una vacía", argumentos: [[0, 6]], espera: [-1, 6] },
    { nombre: "Sin operaciones", argumentos: [[]], espera: [] },
  ],
  solucion: `function minimos(o) { const m = []; return o.map((x) => { if (x) m.push(m.length ? Math.min(m.at(-1), x) : x); else m.pop(); return m.length ? m.at(-1) : -1; }); }`,
} satisfies Ejercicio;
