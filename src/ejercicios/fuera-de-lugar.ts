import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'fuera_de_lugar', plantilla: 'def fuera_de_lugar(lista, pivote):\n    # Los menores que el pivote deben ir delante. Devuelve cuántos de los puestos de delante están ocupados por uno que no es menor\n    return 0\n' },
    javascript: { funcion: 'fueraDeLugar', plantilla: 'function fueraDeLugar(lista, pivote) {\n  // Los menores que el pivote deben ir delante. Devuelve cuántos de los puestos de delante están ocupados por uno que no es menor\n  return 0;\n}\n' },
    typescript: { funcion: 'fueraDeLugar', plantilla: 'function fueraDeLugar(lista: number[], pivote: number): number {\n  // Los menores que el pivote deben ir delante. Devuelve cuántos de los puestos de delante están ocupados por uno que no es menor\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos", argumentos: [[6, 2, 8, 1, 7, 3, 4], 4], espera: 2 },
    { nombre: "Ninguno", argumentos: [[1, 2, 9, 8], 5], espera: 0 },
    { nombre: "Todos", argumentos: [[8, 9, 1, 2], 5], espera: 2 },
    { nombre: "No hay menores", argumentos: [[5, 6], 3], espera: 0 },
    { nombre: "Vacía", argumentos: [[], 3], espera: 0 },
  ],
  solucion: `function fueraDeLugar(l, p) { const m = l.filter((x) => x < p).length; let c = 0; for (let i = 0; i < m; i++) if (l[i] >= p) c++; return c; }`,
} satisfies Ejercicio;
