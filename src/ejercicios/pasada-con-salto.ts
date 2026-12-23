import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'con_salto', plantilla: 'def con_salto(lista, salto):\n    # Haz la inserción comparando cada dato con el que está «salto» puestos antes, y devuelve la lista\n    return lista\n' },
    javascript: { funcion: 'conSalto', plantilla: 'function conSalto(lista, salto) {\n  // Haz la inserción comparando cada dato con el que está «salto» puestos antes, y devuelve la lista\n  return lista;\n}\n' },
    typescript: { funcion: 'conSalto', plantilla: 'function conSalto(lista: number[], salto: number): number[] {\n  // Haz la inserción comparando cada dato con el que está «salto» puestos antes, y devuelve la lista\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: "Salto 4", argumentos: [[8, 5, 3, 7, 1, 6, 2, 4], 4], espera: [1, 5, 2, 4, 8, 6, 3, 7] },
    { nombre: "Salto 2", argumentos: [[1, 5, 2, 4, 8, 6, 3, 7], 2], espera: [1, 4, 2, 5, 3, 6, 8, 7] },
    { nombre: "Salto 1: ordena todo", argumentos: [[4, 3, 2, 1], 1], espera: [1, 2, 3, 4] },
    { nombre: "Salto mayor que la lista", argumentos: [[3, 1, 2], 5], espera: [3, 1, 2] },
  ],
  solucion: `function conSalto(l, s) { for (let i = s; i < l.length; i++) { const v = l[i]; let j = i; while (j >= s && l[j - s] > v) { l[j] = l[j - s]; j -= s; } l[j] = v; } return l; }`,
} satisfies Ejercicio;
