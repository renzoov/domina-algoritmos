import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'simular', plantilla: 'def simular(operaciones):\n    # Un número positivo se pone; un 0 quita la cima, si la hay. Devuelve la pila, con la cima al final\n    return operaciones\n' },
    javascript: { funcion: 'simular', plantilla: 'function simular(operaciones) {\n  // Un número positivo se pone; un 0 quita la cima, si la hay. Devuelve la pila, con la cima al final\n  return operaciones;\n}\n' },
    typescript: { funcion: 'simular', plantilla: 'function simular(operaciones: number[]): number[] {\n  // Un número positivo se pone; un 0 quita la cima, si la hay. Devuelve la pila, con la cima al final\n  return operaciones;\n}\n' },
  },
  pruebas: [
    { nombre: "Poner y quitar", argumentos: [[7, 3, 9, 0, 5]], espera: [7, 3, 5] },
    { nombre: "Quitar de más", argumentos: [[7, 0, 0, 4]], espera: [4] },
    { nombre: "Todo fuera", argumentos: [[1, 2, 0, 0]], espera: [] },
    { nombre: "Solo poner", argumentos: [[1, 2, 3]], espera: [1, 2, 3] },
    { nombre: "Sin operaciones", argumentos: [[]], espera: [] },
  ],
  solucion: `function simular(o) { const p = []; for (const x of o) { if (x) p.push(x); else p.pop(); } return p; }`,
} satisfies Ejercicio;
