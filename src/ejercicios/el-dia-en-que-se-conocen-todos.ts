import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'dia_de_todos', plantilla: 'def dia_de_todos(n, amistades):\n    # Cada amistad es [día, a, b], sin orden. Los amigos de mis amigos son de mi grupo. ¿Qué día quedan los n en un solo grupo? Si no pasa nunca, -1\n    return None\n' },
    javascript: { funcion: 'diaDeTodos', plantilla: 'function diaDeTodos(n, amistades) {\n  // Cada amistad es [día, a, b], sin orden. Los amigos de mis amigos son de mi grupo. ¿Qué día quedan los n en un solo grupo? Si no pasa nunca, -1\n  return null;\n}\n' },
    typescript: { funcion: 'diaDeTodos', plantilla: 'function diaDeTodos(n: number, amistades: [number, number, number][]): number {\n  // Cada amistad es [día, a, b], sin orden. Los amigos de mis amigos son de mi grupo. ¿Qué día quedan los n en un solo grupo? Si no pasa nunca, -1\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro", argumentos: [4, [[8, 0, 3], [2, 0, 1], [5, 2, 3], [9, 1, 2]]], espera: 8 },
    { nombre: "Sobra una", argumentos: [3, [[1, 0, 1], [2, 0, 1], [3, 1, 2]]], espera: 3 },
    { nombre: "Nunca", argumentos: [3, [[1, 0, 1]]], espera: -1 },
    { nombre: "Uno solo", argumentos: [1, []], espera: 0 },
  ],
  solucion: `function diaDeTodos(n, am) { if (n === 1) return 0; const j = [...Array(n).keys()], r = (v) => { while (j[v] !== v) v = j[v]; return v; }; for (const [d, a, b] of [...am].sort((x, y) => x[0] - y[0])) { const x = r(a), y = r(b); if (x !== y) { j[x] = y; if (--n === 1) return d; } } return -1; }`,
} satisfies Ejercicio;
