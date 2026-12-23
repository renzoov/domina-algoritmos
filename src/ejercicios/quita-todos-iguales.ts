import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'quitar_todos', plantilla: 'def quitar_todos(valores, siguiente, inicio, valor):\n    # Quita todos los nodos con ese valor y devuelve [inicio, siguiente]; no toques los enlaces de los quitados\n    return [inicio, siguiente]\n' },
    javascript: { funcion: 'quitarTodos', plantilla: 'function quitarTodos(valores, siguiente, inicio, valor) {\n  // Quita todos los nodos con ese valor y devuelve [inicio, siguiente]; no toques los enlaces de los quitados\n  return [inicio, siguiente];\n}\n' },
    typescript: { funcion: 'quitarTodos', plantilla: 'function quitarTodos(valores: number[], siguiente: number[], inicio: number, valor: number): [number, number[]] {\n  // Quita todos los nodos con ese valor y devuelve [inicio, siguiente]; no toques los enlaces de los quitados\n  return [inicio, siguiente];\n}\n' },
  },
  pruebas: [
    { nombre: "Al principio y en el medio", argumentos: [[3, 3, 7, 3, 9], [1, 2, 3, 4, -1], 0, 3], espera: [2, [1, 2, 4, 4, -1]] },
    { nombre: "Todos", argumentos: [[3, 3], [1, -1], 0, 3], espera: [-1, [1, -1]] },
    { nombre: "Al final", argumentos: [[7, 3, 3], [1, 2, -1], 0, 3], espera: [0, [-1, 2, -1]] },
    { nombre: "Ninguno", argumentos: [[7, 9], [1, -1], 0, 3], espera: [0, [1, -1]] },
    { nombre: "Lista vacía", argumentos: [[], [], -1, 3], espera: [-1, []] },
  ],
  solucion: `function quitarTodos(v, s, ini, x) { const c = v.length; s.push(ini); let a = c; while (s[a] !== -1) { if (v[s[a]] === x) s[a] = s[s[a]]; else a = s[a]; } const i = s.pop(); return [a === c ? i : i, s]; }`,
} satisfies Ejercicio;
