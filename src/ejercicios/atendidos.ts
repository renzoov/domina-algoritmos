import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'atendidos', plantilla: 'def atendidos(operaciones):\n    # Un número positivo llega a la cola; un 0 atiende al primero, si hay alguien. Devuelve los atendidos, en orden\n    return operaciones\n' },
    javascript: { funcion: 'atendidos', plantilla: 'function atendidos(operaciones) {\n  // Un número positivo llega a la cola; un 0 atiende al primero, si hay alguien. Devuelve los atendidos, en orden\n  return operaciones;\n}\n' },
    typescript: { funcion: 'atendidos', plantilla: 'function atendidos(operaciones: number[]): number[] {\n  // Un número positivo llega a la cola; un 0 atiende al primero, si hay alguien. Devuelve los atendidos, en orden\n  return operaciones;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos atendidos", argumentos: [[7, 3, 9, 0, 0, 5]], espera: [7, 3] },
    { nombre: "Atender sin nadie", argumentos: [[0, 4, 0, 0]], espera: [4] },
    { nombre: "Llegan entre medias", argumentos: [[1, 0, 2, 3, 0]], espera: [1, 2] },
    { nombre: "Nadie atiende", argumentos: [[5, 6]], espera: [] },
    { nombre: "Sin operaciones", argumentos: [[]], espera: [] },
  ],
  solucion: `function atendidos(o) { const c = [], r = []; let i = 0; for (const x of o) { if (x) c.push(x); else if (i < c.length) r.push(c[i++]); } return r; }`,
} satisfies Ejercicio;
