import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cubetas', plantilla: 'def cubetas(lista, n, tope):\n    # Reparte los números, que van de 0 a tope - 1, en n cubetas iguales. Devuelve las cubetas sin ordenar por dentro\n    return []\n' },
    javascript: { funcion: 'cubetas', plantilla: 'function cubetas(lista, n, tope) {\n  // Reparte los números, que van de 0 a tope - 1, en n cubetas iguales. Devuelve las cubetas sin ordenar por dentro\n  return [];\n}\n' },
    typescript: { funcion: 'cubetas', plantilla: 'function cubetas(lista: number[], n: number, tope: number): number[][] {\n  // Reparte los números, que van de 0 a tope - 1, en n cubetas iguales. Devuelve las cubetas sin ordenar por dentro\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco cubetas", argumentos: [[42, 7, 58, 31], 5, 100], espera: [[7], [31], [42, 58], [], []] },
    { nombre: "Los extremos", argumentos: [[0, 99], 4, 100], espera: [[0], [], [], [99]] },
    { nombre: "Una cubeta", argumentos: [[3, 1, 2], 1, 10], espera: [[3, 1, 2]] },
    { nombre: "Sin números", argumentos: [[], 2, 10], espera: [[], []] },
  ],
  solucion: `function cubetas(l, n, t) { const c = Array.from({ length: n }, () => []); for (const x of l) c[Math.floor((x * n) / t)].push(x); return c; }`,
} satisfies Ejercicio;
