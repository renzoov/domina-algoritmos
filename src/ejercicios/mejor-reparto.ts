import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'reparte', plantilla: 'def reparte(tareas, personas):\n    # Reparte las tareas (sus horas) entre las personas. ¿Cuántas horas trabaja la más cargada, en el mejor reparto?\n    return 0\n' },
    javascript: { funcion: 'reparte', plantilla: 'function reparte(tareas, personas) {\n  // Reparte las tareas (sus horas) entre las personas. ¿Cuántas horas trabaja la más cargada, en el mejor reparto?\n  return 0;\n}\n' },
    typescript: { funcion: 'reparte', plantilla: 'function reparte(tareas: number[], personas: number): number {\n  // Reparte las tareas (sus horas) entre las personas. ¿Cuántas horas trabaja la más cargada, en el mejor reparto?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres personas", argumentos: [[3, 2, 3], 3], espera: 3 },
    { nombre: "Dos personas", argumentos: [[1, 2, 4, 7, 8], 2], espera: 11 },
    { nombre: "Lo voraz falla", argumentos: [[3, 3, 2, 2, 2], 2], espera: 6 },
    { nombre: "Muchas tareas", argumentos: [[9, 8, 7, 6, 5, 5, 4, 4, 3, 3, 2, 2], 4], espera: 15 },
    { nombre: "Una persona", argumentos: [[5, 5], 1], espera: 10 },
  ],
  solucion: `function reparte(t, p) { const x = [...t].sort((a, b) => b - a), c = Array(p).fill(0); let m = Infinity; const va = (k) => { if (Math.max(...c) >= m) return; if (k === x.length) { m = Math.max(...c); return; } const v = new Set(); for (let i = 0; i < p; i++) { if (v.has(c[i])) continue; v.add(c[i]); c[i] += x[k]; va(k + 1); c[i] -= x[k]; } }; va(0); return m; }`,
} satisfies Ejercicio;
