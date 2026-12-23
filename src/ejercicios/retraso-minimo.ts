import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'retraso', plantilla: 'def retraso(tareas):\n    # Cada tarea es [minutos, fecha límite], y se hacen de una en una desde el minuto 0. El retraso de una es lo que se pasa de su límite, o 0. Ordénalas para que el mayor retraso sea lo más pequeño posible. ¿Cuánto vale?\n    return 0\n' },
    javascript: { funcion: 'retraso', plantilla: 'function retraso(tareas) {\n  // Cada tarea es [minutos, fecha límite], y se hacen de una en una desde el minuto 0. El retraso de una es lo que se pasa de su límite, o 0. Ordénalas para que el mayor retraso sea lo más pequeño posible. ¿Cuánto vale?\n  return 0;\n}\n' },
    typescript: { funcion: 'retraso', plantilla: 'function retraso(tareas: number[][]): number {\n  // Cada tarea es [minutos, fecha límite], y se hacen de una en una desde el minuto 0. El retraso de una es lo que se pasa de su límite, o 0. Ordénalas para que el mayor retraso sea lo más pequeño posible. ¿Cuánto vale?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Alguna se retrasa", argumentos: [[[3, 6], [2, 8], [1, 9], [4, 9], [3, 14], [2, 15]]], espera: 1 },
    { nombre: "Todas a tiempo", argumentos: [[[1, 5], [2, 3]]], espera: 0 },
    { nombre: "La larga es urgente", argumentos: [[[1, 100], [10, 10]]], espera: 0 },
    { nombre: "Imposible llegar", argumentos: [[[5, 2], [5, 2]]], espera: 8 },
  ],
  solucion: `function retraso(t) { let r = 0, m = 0; for (const [k, l] of [...t].sort((a, b) => a[1] - b[1])) { r += k; m = Math.max(m, r - l); } return m; }`,
} satisfies Ejercicio;
