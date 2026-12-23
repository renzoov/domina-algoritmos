import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'movimientos', plantilla: 'def movimientos(operaciones):\n    # Cola con dos pilas: 1 mete y 0 saca. Cuenta cada dato puesto en una pila y cada dato que sale de la cola\n    return operaciones.length\n' },
    javascript: { funcion: 'movimientos', plantilla: 'function movimientos(operaciones) {\n  // Cola con dos pilas: 1 mete y 0 saca. Cuenta cada dato puesto en una pila y cada dato que sale de la cola\n  return operaciones.length;\n}\n' },
    typescript: { funcion: 'movimientos', plantilla: 'function movimientos(operaciones: number[]): number {\n  // Cola con dos pilas: 1 mete y 0 saca. Cuenta cada dato puesto en una pila y cada dato que sale de la cola\n  return operaciones.length;\n}\n' },
  },
  pruebas: [
    { nombre: "El del dibujo", argumentos: [[1, 1, 1, 0, 1, 0, 0, 0]], espera: 12 },
    { nombre: "Solo meter", argumentos: [[1, 1, 1]], espera: 3 },
    { nombre: "Uno entra y sale", argumentos: [[1, 0]], espera: 3 },
    { nombre: "Sacar sin nadie", argumentos: [[0, 0]], espera: 0 },
    { nombre: "Quedan sin pasar", argumentos: [[1, 1, 0, 1]], espera: 6 },
  ],
  solucion: `function movimientos(o) { let a = 0, b = 0, p = 0; for (const x of o) { if (x) { a++; p++; } else { if (!b) { p += a; b = a; a = 0; } if (b) { b--; p++; } } } return p; }`,
} satisfies Ejercicio;
