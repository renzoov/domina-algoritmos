import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tres_colores', plantilla: 'def tres_colores(lista):\n    # Solo hay 0, 1 y 2. Ordénalos en una sola pasada, moviéndolos dentro de la lista\n    return lista\n' },
    javascript: { funcion: 'tresColores', plantilla: 'function tresColores(lista) {\n  // Solo hay 0, 1 y 2. Ordénalos en una sola pasada, moviéndolos dentro de la lista\n  return lista;\n}\n' },
    typescript: { funcion: 'tresColores', plantilla: 'function tresColores(lista: number[]): number[] {\n  // Solo hay 0, 1 y 2. Ordénalos en una sola pasada, moviéndolos dentro de la lista\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: "Mezclados", argumentos: [[2, 0, 1, 2, 0, 1]], espera: [0, 0, 1, 1, 2, 2] },
    { nombre: "Sin unos", argumentos: [[2, 0, 2]], espera: [0, 2, 2] },
    { nombre: "Todos iguales", argumentos: [[1, 1]], espera: [1, 1] },
    { nombre: "Al revés", argumentos: [[2, 1, 0]], espera: [0, 1, 2] },
    { nombre: "Vacía", argumentos: [[]], espera: [] },
  ],
  solucion: `function tresColores(l) { let a = 0, i = 0, b = l.length - 1; while (i <= b) { if (l[i] === 0) { [l[a], l[i]] = [l[i], l[a]]; a++; i++; } else if (l[i] === 2) { [l[b], l[i]] = [l[i], l[b]]; b--; } else i++; } return l; }`,
} satisfies Ejercicio;
