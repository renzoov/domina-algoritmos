import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'trozos', plantilla: 'def trozos(datos, caben):\n    # En la memoria solo caben unos pocos. Lee los datos por trozos de ese tamaño y devuelve cada trozo ya ordenado\n    return []\n' },
    javascript: { funcion: 'trozos', plantilla: 'function trozos(datos, caben) {\n  // En la memoria solo caben unos pocos. Lee los datos por trozos de ese tamaño y devuelve cada trozo ya ordenado\n  return [];\n}\n' },
    typescript: { funcion: 'trozos', plantilla: 'function trozos(datos: number[], caben: number): number[][] {\n  // En la memoria solo caben unos pocos. Lee los datos por trozos de ese tamaño y devuelve cada trozo ya ordenado\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres trozos", argumentos: [[7, 2, 9, 4, 1, 8, 3, 6, 5], 3], espera: [[2, 7, 9], [1, 4, 8], [3, 5, 6]] },
    { nombre: "El último es corto", argumentos: [[5, 4, 3, 2, 1], 2], espera: [[4, 5], [2, 3], [1]] },
    { nombre: "Caben todos", argumentos: [[3, 1, 2], 10], espera: [[1, 2, 3]] },
    { nombre: "Con un diez", argumentos: [[10, 9], 2], espera: [[9, 10]] },
    { nombre: "Sin datos", argumentos: [[], 3], espera: [] },
  ],
  solucion: `function trozos(d, m) { const r = []; for (let i = 0; i < d.length; i += m) r.push(d.slice(i, i + m).sort((a, b) => a - b)); return r; }`,
} satisfies Ejercicio;
