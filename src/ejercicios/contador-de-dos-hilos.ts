import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'contador', plantilla: 'def contador(pasos):\n    # Un contador empieza en 0. [hilo, 0]: ese hilo lee el contador. [hilo, 1]: escribe lo que leyó más 1. ¿Cuánto vale al final?\n    return 0\n' },
    javascript: { funcion: 'contador', plantilla: 'function contador(pasos) {\n  // Un contador empieza en 0. [hilo, 0]: ese hilo lee el contador. [hilo, 1]: escribe lo que leyó más 1. ¿Cuánto vale al final?\n  return 0;\n}\n' },
    typescript: { funcion: 'contador', plantilla: 'function contador(pasos: number[][]): number {\n  // Un contador empieza en 0. [hilo, 0]: ese hilo lee el contador. [hilo, 1]: escribe lo que leyó más 1. ¿Cuánto vale al final?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Se pisan", argumentos: [[[1, 0], [2, 0], [1, 1], [2, 1]]], espera: 1 },
    { nombre: "Por turnos", argumentos: [[[1, 0], [1, 1], [2, 0], [2, 1]]], espera: 2 },
    { nombre: "Uno llega muy tarde", argumentos: [[[1, 0], [2, 0], [2, 1], [2, 0], [2, 1], [1, 1]]], espera: 1 },
    { nombre: "Nadie escribe", argumentos: [[[1, 0], [2, 0]]], espera: 0 },
  ],
  solucion: `function contador(ps) { let v = 0; const l = {}; for (const [h, e] of ps) { if (e) v = l[h] + 1; else l[h] = v; } return v; }`,
} satisfies Ejercicio;
