import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'salas', plantilla: 'def salas(reuniones):\n    # Cada reunión es [inicio, fin] y deja la sala libre justo en fin. ¿Cuántas salas hacen falta como mínimo?\n    return 0\n' },
    javascript: { funcion: 'salas', plantilla: 'function salas(reuniones) {\n  // Cada reunión es [inicio, fin] y deja la sala libre justo en fin. ¿Cuántas salas hacen falta como mínimo?\n  return 0;\n}\n' },
    typescript: { funcion: 'salas', plantilla: 'function salas(reuniones: number[][]): number {\n  // Cada reunión es [inicio, fin] y deja la sala libre justo en fin. ¿Cuántas salas hacen falta como mínimo?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos a la vez", argumentos: [[[0, 30], [5, 10], [15, 20]]], espera: 2 },
    { nombre: "Una detrás de otra", argumentos: [[[10, 20], [0, 10], [20, 30]]], espera: 1 },
    { nombre: "Todas a la vez", argumentos: [[[1, 9], [2, 8], [3, 7]]], espera: 3 },
    { nombre: "Se libera a tiempo", argumentos: [[[0, 10], [5, 15], [10, 20], [15, 25]]], espera: 2 },
    { nombre: "Ninguna", argumentos: [[]], espera: 0 },
  ],
  solucion: `function salas(rs) { rs.sort((a, b) => a[0] - b[0]); const f = []; for (const [a, b] of rs) { f.sort((x, y) => x - y); if (f.length && f[0] <= a) f[0] = b; else f.push(b); } return f.length; }`,
} satisfies Ejercicio;
