import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'acomoda', plantilla: 'def acomoda(lista):\n    # Todos están en orden menos el último. Llévalo a su sitio y devuelve la lista\n    return lista\n' },
    javascript: { funcion: 'acomoda', plantilla: 'function acomoda(lista) {\n  // Todos están en orden menos el último. Llévalo a su sitio y devuelve la lista\n  return lista;\n}\n' },
    typescript: { funcion: 'acomoda', plantilla: 'function acomoda(lista: number[]): number[] {\n  // Todos están en orden menos el último. Llévalo a su sitio y devuelve la lista\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: "Al medio", argumentos: [[2, 4, 5, 9, 3]], espera: [2, 3, 4, 5, 9] },
    { nombre: "Al principio", argumentos: [[2, 4, 5, 1]], espera: [1, 2, 4, 5] },
    { nombre: "Ya está en su sitio", argumentos: [[2, 4, 7]], espera: [2, 4, 7] },
    { nombre: "Igual a otro", argumentos: [[1, 3, 5, 3]], espera: [1, 3, 3, 5] },
    { nombre: "Uno", argumentos: [[6]], espera: [6] },
  ],
  solucion: `function acomoda(l) { let j = l.length - 1; const v = l[j]; while (j > 0 && l[j - 1] > v) { l[j] = l[j - 1]; j--; } l[j] = v; return l; }`,
} satisfies Ejercicio;
