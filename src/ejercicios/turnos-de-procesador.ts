import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'terminan', plantilla: 'def terminan(tiempos, turno):\n    # Cada tarea recibe turno segundos y, si no acaba, vuelve al final. Devuelve las posiciones en el orden en que terminan\n    return tiempos\n' },
    javascript: { funcion: 'terminan', plantilla: 'function terminan(tiempos, turno) {\n  // Cada tarea recibe turno segundos y, si no acaba, vuelve al final. Devuelve las posiciones en el orden en que terminan\n  return tiempos;\n}\n' },
    typescript: { funcion: 'terminan', plantilla: 'function terminan(tiempos: number[], turno: number): number[] {\n  // Cada tarea recibe turno segundos y, si no acaba, vuelve al final. Devuelve las posiciones en el orden en que terminan\n  return tiempos;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres tareas", argumentos: [[5, 2, 3], 2], espera: [1, 2, 0] },
    { nombre: "Todas caben en un turno", argumentos: [[1, 1, 1], 5], espera: [0, 1, 2] },
    { nombre: "Turnos de uno", argumentos: [[3, 1, 2], 1], espera: [1, 2, 0] },
    { nombre: "Justas", argumentos: [[4, 2], 2], espera: [1, 0] },
    { nombre: "Ninguna", argumentos: [[], 3], espera: [] },
  ],
  solucion: `function terminan(t, k) { const q = t.map((x, i) => [i, x]), r = []; for (let i = 0; i < q.length; i++) { const [n, x] = q[i]; if (x <= k) r.push(n); else q.push([n, x - k]); } return r; }`,
} satisfies Ejercicio;
