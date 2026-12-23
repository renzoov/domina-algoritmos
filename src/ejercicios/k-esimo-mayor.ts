import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'k_mayor', plantilla: 'def k_mayor(lista, k):\n    # Devuelve el k-ésimo mayor (k = 1 es el mayor), sin ordenar toda la lista. Los repetidos cuentan\n    return lista[0]\n' },
    javascript: { funcion: 'kMayor', plantilla: 'function kMayor(lista, k) {\n  // Devuelve el k-ésimo mayor (k = 1 es el mayor), sin ordenar toda la lista. Los repetidos cuentan\n  return lista[0];\n}\n' },
    typescript: { funcion: 'kMayor', plantilla: 'function kMayor(lista: number[], k: number): number {\n  // Devuelve el k-ésimo mayor (k = 1 es el mayor), sin ordenar toda la lista. Los repetidos cuentan\n  return lista[0];\n}\n' },
  },
  pruebas: [
    { nombre: "Segundo mayor", argumentos: [[3, 2, 1, 5, 6, 4], 2], espera: 5 },
    { nombre: "El mayor", argumentos: [[7, 9, 8], 1], espera: 9 },
    { nombre: "El menor", argumentos: [[7, 9, 8], 3], espera: 7 },
    { nombre: "Repetidos", argumentos: [[5, 5, 1], 2], espera: 5 },
    { nombre: "Uno", argumentos: [[4], 1], espera: 4 },
  ],
  solucion: `function kMayor(l, k) { const p = l[l.length >> 1], a = l.filter((x) => x > p), i = l.filter((x) => x === p).length; if (k <= a.length) return kMayor(a, k); if (k <= a.length + i) return p; return kMayor(l.filter((x) => x < p), k - a.length - i); }`,
} satisfies Ejercicio;
