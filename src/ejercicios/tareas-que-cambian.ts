import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'atiende', plantilla: 'def atiende(sucesos):\n    # [tarea, prioridad] añade la tarea o cambia su prioridad. [] saca la de menor número de prioridad (si empatan, la de menor número de tarea). ¿Qué tareas van saliendo? Nunca se saca de una cola vacía\n    return []\n' },
    javascript: { funcion: 'atiende', plantilla: 'function atiende(sucesos) {\n  // [tarea, prioridad] añade la tarea o cambia su prioridad. [] saca la de menor número de prioridad (si empatan, la de menor número de tarea). ¿Qué tareas van saliendo? Nunca se saca de una cola vacía\n  return [];\n}\n' },
    typescript: { funcion: 'atiende', plantilla: 'function atiende(sucesos: number[][]): number[] {\n  // [tarea, prioridad] añade la tarea o cambia su prioridad. [] saca la de menor número de prioridad (si empatan, la de menor número de tarea). ¿Qué tareas van saliendo? Nunca se saca de una cola vacía\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Una se adelanta", argumentos: [[[0, 50], [1, 20], [0, 10], [], []]], espera: [0, 1] },
    { nombre: "Una se retrasa", argumentos: [[[0, 5], [1, 20], [0, 90], [], []]], espera: [1, 0] },
    { nombre: "Vuelve a entrar", argumentos: [[[3, 1], [], [3, 2], []]], espera: [3, 3] },
    { nombre: "Empate", argumentos: [[[2, 7], [1, 7], []]], espera: [1] },
  ],
  solucion: `function atiende(ss) { const m = new Map(), r = []; for (const s of ss) { if (s.length) { m.set(s[0], s[1]); continue; } const t = [...m].sort((a, b) => a[1] - b[1] || a[0] - b[0])[0][0]; m.delete(t); r.push(t); } return r; }`,
} satisfies Ejercicio;
