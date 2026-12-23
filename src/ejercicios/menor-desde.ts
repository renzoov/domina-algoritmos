import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'menor_desde', plantilla: 'def menor_desde(lista, desde):\n    # Devuelve la posición del menor, mirando solo desde la posición «desde». En un empate, la primera\n    return desde\n' },
    javascript: { funcion: 'menorDesde', plantilla: 'function menorDesde(lista, desde) {\n  // Devuelve la posición del menor, mirando solo desde la posición «desde». En un empate, la primera\n  return desde;\n}\n' },
    typescript: { funcion: 'menorDesde', plantilla: 'function menorDesde(lista: number[], desde: number): number {\n  // Devuelve la posición del menor, mirando solo desde la posición «desde». En un empate, la primera\n  return desde;\n}\n' },
  },
  pruebas: [
    { nombre: "Desde el principio", argumentos: [[5, 2, 4, 1, 3], 0], espera: 3 },
    { nombre: "Con el 1 ya puesto", argumentos: [[1, 2, 4, 5, 3], 2], espera: 4 },
    { nombre: "Empate", argumentos: [[9, 3, 8, 3], 0], espera: 1 },
    { nombre: "Solo queda uno", argumentos: [[1, 2, 3], 2], espera: 2 },
    { nombre: "Negativos", argumentos: [[0, -5, 4, -8], 1], espera: 3 },
  ],
  solucion: `function menorDesde(l, d) { let m = d; for (let j = d + 1; j < l.length; j++) if (l[j] < l[m]) m = j; return m; }`,
} satisfies Ejercicio;
