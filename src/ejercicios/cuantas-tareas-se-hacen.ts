import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hechas', plantilla: 'def hechas(sabe, tareas):\n    # sabe[p] son las tareas que sabe hacer la persona p. Cada persona hace una como mucho. ¿Cuántas tareas se pueden hacer?\n    return 0\n' },
    javascript: { funcion: 'hechas', plantilla: 'function hechas(sabe, tareas) {\n  // sabe[p] son las tareas que sabe hacer la persona p. Cada persona hace una como mucho. ¿Cuántas tareas se pueden hacer?\n  return 0;\n}\n' },
    typescript: { funcion: 'hechas', plantilla: 'function hechas(sabe: number[][], tareas: number): number {\n  // sabe[p] son las tareas que sabe hacer la persona p. Cada persona hace una como mucho. ¿Cuántas tareas se pueden hacer?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Todas, con cambios", argumentos: [[[0, 1], [0], [1, 2, 3], [2]], 4], espera: 4 },
    { nombre: "Tres para dos tareas", argumentos: [[[0, 1], [0], [1]], 2], espera: 2 },
    { nombre: "Todos quieren la misma", argumentos: [[[0], [0], [0]], 3], espera: 1 },
    { nombre: "Nadie sabe nada", argumentos: [[[], []], 2], espera: 0 },
  ],
  solucion: `function hechas(sabe, n) { const d = Array(n).fill(-1), f = (p, v) => sabe[p].some((t) => { if (v.has(t)) return false; v.add(t); if (d[t] < 0 || f(d[t], v)) { d[t] = p; return true; } return false; }); return sabe.filter((_, p) => f(p, new Set())).length; }`,
} satisfies Ejercicio;
