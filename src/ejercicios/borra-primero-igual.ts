import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'borrar', plantilla: 'def borrar(valores, siguiente, inicio, valor):\n    # Quita el primer nodo con ese valor y devuelve [inicio, siguiente]; no toques el enlace del nodo quitado\n    return [inicio, siguiente]\n' },
    javascript: { funcion: 'borrar', plantilla: 'function borrar(valores, siguiente, inicio, valor) {\n  // Quita el primer nodo con ese valor y devuelve [inicio, siguiente]; no toques el enlace del nodo quitado\n  return [inicio, siguiente];\n}\n' },
    typescript: { funcion: 'borrar', plantilla: 'function borrar(valores: number[], siguiente: number[], inicio: number, valor: number): [number, number[]] {\n  // Quita el primer nodo con ese valor y devuelve [inicio, siguiente]; no toques el enlace del nodo quitado\n  return [inicio, siguiente];\n}\n' },
  },
  pruebas: [
    { nombre: "Uno del medio", argumentos: [[7, 3, 9], [1, 2, -1], 0, 3], espera: [0, [2, 2, -1]] },
    { nombre: "El primero", argumentos: [[7, 3, 9], [1, 2, -1], 0, 7], espera: [1, [1, 2, -1]] },
    { nombre: "El último", argumentos: [[7, 3, 9], [1, 2, -1], 0, 9], espera: [0, [1, -1, -1]] },
    { nombre: "No está", argumentos: [[7, 3, 9], [1, 2, -1], 0, 4], espera: [0, [1, 2, -1]] },
    { nombre: "Repetido: solo el primero", argumentos: [[3, 3], [1, -1], 0, 3], espera: [1, [1, -1]] },
    { nombre: "Lista vacía", argumentos: [[], [], -1, 3], espera: [-1, []] },
  ],
  solucion: `function borrar(v, s, i, x) { let a = -1, n = i; while (n !== -1 && v[n] !== x) { a = n; n = s[n]; } if (n === -1) return [i, s]; if (a === -1) return [s[n], s]; s[a] = s[n]; return [i, s]; }`,
} satisfies Ejercicio;
