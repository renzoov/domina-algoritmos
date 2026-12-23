import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'menores', plantilla: 'def menores(numeros, k):\n    # Devuelve los k números más pequeños, de menor a mayor. No cambies la lista que recibes\n    return numeros\n' },
    javascript: { funcion: 'menores', plantilla: 'function menores(numeros, k) {\n  // Devuelve los k números más pequeños, de menor a mayor. No cambies la lista que recibes\n  return numeros;\n}\n' },
    typescript: { funcion: 'menores', plantilla: 'function menores(numeros: number[], k: number): number[] {\n  // Devuelve los k números más pequeños, de menor a mayor. No cambies la lista que recibes\n  return numeros;\n}\n' },
  },
  pruebas: [
    { nombre: "Los tres menores", argumentos: [[9, 4, 7, 1, 8], 3], espera: [1, 4, 7] },
    { nombre: "Números de dos cifras", argumentos: [[10, 9, 100, 1], 2], espera: [1, 9] },
    { nombre: "Con repetidos", argumentos: [[5, 2, 2, 7], 2], espera: [2, 2] },
    { nombre: "k es mayor que la lista", argumentos: [[3, 1], 5], espera: [1, 3] },
    { nombre: "Ninguno", argumentos: [[3, 1], 0], espera: [] },
  ],
  solucion: `function menores(ns, k) { return [...ns].sort((a, b) => a - b).slice(0, k); }`,
} satisfies Ejercicio;
