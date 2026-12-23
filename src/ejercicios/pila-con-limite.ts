import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'rechazados', plantilla: 'def rechazados(capacidad, operaciones):\n    # Pila de tamaño fijo: un número se pone y un 0 quita. Devuelve los que no cupieron, en orden\n    return operaciones\n' },
    javascript: { funcion: 'rechazados', plantilla: 'function rechazados(capacidad, operaciones) {\n  // Pila de tamaño fijo: un número se pone y un 0 quita. Devuelve los que no cupieron, en orden\n  return operaciones;\n}\n' },
    typescript: { funcion: 'rechazados', plantilla: 'function rechazados(capacidad: number, operaciones: number[]): number[] {\n  // Pila de tamaño fijo: un número se pone y un 0 quita. Devuelve los que no cupieron, en orden\n  return operaciones;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos casillas", argumentos: [2, [7, 3, 9, 0, 5]], espera: [9] },
    { nombre: "Caben todos", argumentos: [3, [1, 2, 3]], espera: [] },
    { nombre: "Sin sitio", argumentos: [0, [4, 6]], espera: [4, 6] },
    { nombre: "Quitar de una vacía no hace sitio extra", argumentos: [1, [0, 0, 5, 8]], espera: [8] },
    { nombre: "Entra y sale", argumentos: [1, [1, 0, 2, 0, 3]], espera: [] },
  ],
  solucion: `function rechazados(c, o) { let n = 0; const r = []; for (const x of o) { if (!x) { if (n) n--; } else if (n < c) n++; else r.push(x); } return r; }`,
} satisfies Ejercicio;
