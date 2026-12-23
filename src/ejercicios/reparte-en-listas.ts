import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'repartir', plantilla: 'def repartir(llaves, casillas):\n    # Devuelve una lista por casilla con sus llaves, en orden de llegada. Una llave repetida no se agrega otra vez\n    return []\n' },
    javascript: { funcion: 'repartir', plantilla: 'function repartir(llaves, casillas) {\n  // Devuelve una lista por casilla con sus llaves, en orden de llegada. Una llave repetida no se agrega otra vez\n  return [];\n}\n' },
    typescript: { funcion: 'repartir', plantilla: 'function repartir(llaves: number[], casillas: number): number[][] {\n  // Devuelve una lista por casilla con sus llaves, en orden de llegada. Una llave repetida no se agrega otra vez\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "El dibujo", argumentos: [[12, 8, 22, 5, 17], 5], espera: [[5], [], [12, 22, 17], [8], []] },
    { nombre: "Con repetidas", argumentos: [[3, 3, 6, 3], 3], espera: [[3, 6], [], []] },
    { nombre: "Una casilla", argumentos: [[1, 2], 1], espera: [[1, 2]] },
    { nombre: "Sin llaves", argumentos: [[], 2], espera: [[], []] },
  ],
  solucion: `function repartir(ls, m) { const d = Array.from({ length: m }, () => []); for (const x of ls) if (!d[x % m].includes(x)) d[x % m].push(x); return d; }`,
} satisfies Ejercicio;
