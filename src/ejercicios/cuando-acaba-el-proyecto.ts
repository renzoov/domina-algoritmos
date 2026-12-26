import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'acaba', plantilla: 'def acaba(tareas):\n    # Cada tarea: nombre, horas y las que van antes, que siempre aparecen más arriba en la lista. Sin límite de personas, ¿en cuántas horas se acaba todo?\n    return 0\n' },
    javascript: { funcion: 'acaba', plantilla: 'function acaba(tareas) {\n  // Cada tarea: nombre, horas y las que van antes, que siempre aparecen más arriba en la lista. Sin límite de personas, ¿en cuántas horas se acaba todo?\n  return 0;\n}\n' },
    typescript: { funcion: 'acaba', plantilla: 'function acaba(tareas: [string, number, string[]][]): number {\n  // Cada tarea: nombre, horas y las que van antes, que siempre aparecen más arriba en la lista. Sin límite de personas, ¿en cuántas horas se acaba todo?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "pizza", argumentos: [[["masa",2,[]],["salsa",1,[]],["horno",3,["masa","salsa"]]]], espera: 5 },
    { nombre: "sin dependencias", argumentos: [[["a",4,[]],["b",7,[]],["c",1,[]]]], espera: 7 },
    { nombre: "en fila", argumentos: [[["a",1,[]],["b",2,["a"]],["c",3,["b"]]]], espera: 6 },
    { nombre: "dos caminos", argumentos: [[["a",1,[]],["b",5,["a"]],["c",2,["a"]],["d",1,["b","c"]]]], espera: 7 },
    { nombre: "nada", argumentos: [[]], espera: 0 },
  ],
  solucion: `function acaba(tareas) { const f = {}; let t = 0; for (const [n, h, xs] of tareas) { f[n] = h + Math.max(0, ...xs.map((x) => f[x])); t = Math.max(t, f[n]); } return t; }`,
} satisfies Ejercicio;
