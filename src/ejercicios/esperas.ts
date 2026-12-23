import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'esperas', plantilla: 'def esperas(llegadas, duraciones):\n    # Una sola caja atiende por orden de llegada. Devuelve cuánto espera cada persona antes de empezar\n    return llegadas\n' },
    javascript: { funcion: 'esperas', plantilla: 'function esperas(llegadas, duraciones) {\n  // Una sola caja atiende por orden de llegada. Devuelve cuánto espera cada persona antes de empezar\n  return llegadas;\n}\n' },
    typescript: { funcion: 'esperas', plantilla: 'function esperas(llegadas: number[], duraciones: number[]): number[] {\n  // Una sola caja atiende por orden de llegada. Devuelve cuánto espera cada persona antes de empezar\n  return llegadas;\n}\n' },
  },
  pruebas: [
    { nombre: "La impresora", argumentos: [[0, 1, 2], [6, 1, 2]], espera: [0, 5, 5] },
    { nombre: "Nadie coincide", argumentos: [[0, 10], [3, 3]], espera: [0, 0] },
    { nombre: "Llegan a la vez", argumentos: [[0, 0, 0], [2, 2, 2]], espera: [0, 2, 4] },
    { nombre: "Un rato sin nadie", argumentos: [[5, 6], [4, 1]], espera: [0, 3] },
    { nombre: "Sin clientes", argumentos: [[], []], espera: [] },
  ],
  solucion: `function esperas(l, d) { let libre = 0; return l.map((t, i) => { const e = Math.max(t, libre); libre = e + d[i]; return e - t; }); }`,
} satisfies Ejercicio;
