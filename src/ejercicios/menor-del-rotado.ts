import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'menor_rotado', plantilla: 'def menor_rotado(lista):\n    # Una lista ordenada y sin repetidos que se giró. Devuelve el menor, sin mirar todos\n    return lista[0]\n' },
    javascript: { funcion: 'menorRotado', plantilla: 'function menorRotado(lista) {\n  // Una lista ordenada y sin repetidos que se giró. Devuelve el menor, sin mirar todos\n  return lista[0];\n}\n' },
    typescript: { funcion: 'menorRotado', plantilla: 'function menorRotado(lista: number[]): number {\n  // Una lista ordenada y sin repetidos que se giró. Devuelve el menor, sin mirar todos\n  return lista[0];\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [[30, 40, 50, 5, 10, 20]], espera: 5 },
    { nombre: "Sin girar", argumentos: [[1, 2, 3]], espera: 1 },
    { nombre: "Al final", argumentos: [[2, 3, 4, 1]], espera: 1 },
    { nombre: "Dos", argumentos: [[9, 4]], espera: 4 },
    { nombre: "Uno", argumentos: [[6]], espera: 6 },
  ],
  solucion: `function menorRotado(l) { let i = 0, d = l.length - 1; while (i < d) { const m = (i + d) >> 1; if (l[m] > l[d]) i = m + 1; else d = m; } return l[i]; }`,
} satisfies Ejercicio;
