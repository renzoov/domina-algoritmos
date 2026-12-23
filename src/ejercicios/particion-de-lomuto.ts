import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'particiona', plantilla: 'def particiona(lista):\n    # Haz la partición de Lomuto con el último como pivote y devuelve la lista tal como queda\n    return lista\n' },
    javascript: { funcion: 'particiona', plantilla: 'function particiona(lista) {\n  // Haz la partición de Lomuto con el último como pivote y devuelve la lista tal como queda\n  return lista;\n}\n' },
    typescript: { funcion: 'particiona', plantilla: 'function particiona(lista: number[]): number[] {\n  // Haz la partición de Lomuto con el último como pivote y devuelve la lista tal como queda\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: "Siete números", argumentos: [[6, 2, 8, 1, 7, 3, 4]], espera: [2, 1, 3, 4, 7, 8, 6] },
    { nombre: "El pivote es el mayor", argumentos: [[3, 1, 2, 9]], espera: [3, 1, 2, 9] },
    { nombre: "El pivote es el menor", argumentos: [[5, 7, 6, 1]], espera: [1, 7, 6, 5] },
    { nombre: "Dos iguales", argumentos: [[2, 2]], espera: [2, 2] },
    { nombre: "Uno", argumentos: [[8]], espera: [8] },
  ],
  solucion: `function particiona(l) { const f = l.length - 1; let i = 0; for (let j = 0; j < f; j++) if (l[j] < l[f]) { [l[i], l[j]] = [l[j], l[i]]; i++; } [l[i], l[f]] = [l[f], l[i]]; return l; }`,
} satisfies Ejercicio;
