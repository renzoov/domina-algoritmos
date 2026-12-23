import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'agenda', plantilla: 'def agenda(citas):\n    # Cada cita es [inicio, fin], y termina justo antes de fin. Acepta cada una solo si no choca con las ya aceptadas\n    return []\n' },
    javascript: { funcion: 'agenda', plantilla: 'function agenda(citas) {\n  // Cada cita es [inicio, fin], y termina justo antes de fin. Acepta cada una solo si no choca con las ya aceptadas\n  return [];\n}\n' },
    typescript: { funcion: 'agenda', plantilla: 'function agenda(citas: number[][]): boolean[] {\n  // Cada cita es [inicio, fin], y termina justo antes de fin. Acepta cada una solo si no choca con las ya aceptadas\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Una choca", argumentos: [[[10, 20], [15, 25], [20, 30]]], espera: [true, false, true] },
    { nombre: "Dentro de otra", argumentos: [[[10, 40], [20, 30], [5, 10]]], espera: [true, false, true] },
    { nombre: "La envuelve", argumentos: [[[20, 30], [10, 40]]], espera: [true, false] },
    { nombre: "La rechazada no ocupa", argumentos: [[[10, 20], [15, 40], [30, 35]]], espera: [true, false, true] },
    { nombre: "Ninguna", argumentos: [[]], espera: [] },
  ],
  solucion: `function agenda(cs) { let r = null; return cs.map(([a, b]) => { const n = { a, b, i: null, d: null }; if (!r) { r = n; return true; } for (let x = r; ;) { if (b <= x.a) { if (!x.i) { x.i = n; return true; } x = x.i; } else if (a >= x.b) { if (!x.d) { x.d = n; return true; } x = x.d; } else return false; } }); }`,
} satisfies Ejercicio;
