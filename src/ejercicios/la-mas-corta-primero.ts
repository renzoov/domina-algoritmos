import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'orden_de_trabajo', plantilla: 'def orden_de_trabajo(tareas):\n    # Cada tarea es [llega, dura]. Hay una sola máquina: cuando queda libre, hace la más corta de las que ya han llegado; en un empate, la de menor posición. ¿En qué orden se hacen? Devuelve sus posiciones\n    return None\n' },
    javascript: { funcion: 'ordenDeTrabajo', plantilla: 'function ordenDeTrabajo(tareas) {\n  // Cada tarea es [llega, dura]. Hay una sola máquina: cuando queda libre, hace la más corta de las que ya han llegado; en un empate, la de menor posición. ¿En qué orden se hacen? Devuelve sus posiciones\n  return null;\n}\n' },
    typescript: { funcion: 'ordenDeTrabajo', plantilla: 'function ordenDeTrabajo(tareas: [number, number][]): number[] {\n  // Cada tarea es [llega, dura]. Hay una sola máquina: cuando queda libre, hace la más corta de las que ya han llegado; en un empate, la de menor posición. ¿En qué orden se hacen? Devuelve sus posiciones\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro", argumentos: [[[1, 2], [2, 4], [3, 2], [4, 1]]], espera: [0, 2, 3, 1] },
    { nombre: "Llegan juntas", argumentos: [[[7, 10], [7, 12], [7, 5], [7, 4], [7, 2]]], espera: [4, 3, 2, 0, 1] },
    { nombre: "Con espera", argumentos: [[[10, 1], [1, 2]]], espera: [1, 0] },
    { nombre: "Ninguna", argumentos: [[]], espera: [] },
  ],
  solucion: `function ordenDeTrabajo(ts) { const q = ts.map((t, i) => [...t, i]), r = []; let h = 0; while (q.length) { let l = q.filter((t) => t[0] <= h); if (!l.length) { h = Math.min(...q.map((t) => t[0])); l = q.filter((t) => t[0] <= h); } l.sort((a, b) => a[1] - b[1] || a[2] - b[2]); const t = l[0]; r.push(t[2]); h += t[1]; q.splice(q.indexOf(t), 1); } return r; }`,
} satisfies Ejercicio;
