import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'familia', plantilla: 'def familia(n, i):\n    # Un montículo de n datos en un arreglo. Devuelve [padre, hijo izquierdo, hijo derecho] de la posición i, con -1 en los que no existan\n    return [-1, -1, -1]\n' },
    javascript: { funcion: 'familia', plantilla: 'function familia(n, i) {\n  // Un montículo de n datos en un arreglo. Devuelve [padre, hijo izquierdo, hijo derecho] de la posición i, con -1 en los que no existan\n  return [-1, -1, -1];\n}\n' },
    typescript: { funcion: 'familia', plantilla: 'function familia(n: number, i: number): number[] {\n  // Un montículo de n datos en un arreglo. Devuelve [padre, hijo izquierdo, hijo derecho] de la posición i, con -1 en los que no existan\n  return [-1, -1, -1];\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [7, 1], espera: [0, 3, 4] },
    { nombre: "La raíz", argumentos: [7, 0], espera: [-1, 1, 2] },
    { nombre: "Una hoja", argumentos: [7, 6], espera: [2, -1, -1] },
    { nombre: "Un solo hijo", argumentos: [6, 2], espera: [0, 5, -1] },
    { nombre: "Único", argumentos: [1, 0], espera: [-1, -1, -1] },
  ],
  solucion: `function familia(n, i) { const h = (x) => (x < n ? x : -1); return [i ? (i - 1) >> 1 : -1, h(2 * i + 1), h(2 * i + 2)]; }`,
} satisfies Ejercicio;
