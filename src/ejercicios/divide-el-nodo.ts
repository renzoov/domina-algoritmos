import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mete', plantilla: 'def mete(claves, x, maximo):\n    # Mete x en una hoja ordenada. Si no pasa del máximo, devuelve [hoja]. Si pasa, divide: [izquierda, [la que sube], derecha]. Sube la de la posición largo ÷ 2, sin decimales\n    return []\n' },
    javascript: { funcion: 'mete', plantilla: 'function mete(claves, x, maximo) {\n  // Mete x en una hoja ordenada. Si no pasa del máximo, devuelve [hoja]. Si pasa, divide: [izquierda, [la que sube], derecha]. Sube la de la posición largo ÷ 2, sin decimales\n  return [];\n}\n' },
    typescript: { funcion: 'mete', plantilla: 'function mete(claves: number[], x: number, maximo: number): number[][] {\n  // Mete x en una hoja ordenada. Si no pasa del máximo, devuelve [hoja]. Si pasa, divide: [izquierda, [la que sube], derecha]. Sube la de la posición largo ÷ 2, sin decimales\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cabe", argumentos: [[10, 30], 20, 3], espera: [[10, 20, 30]] },
    { nombre: "Se divide", argumentos: [[10, 20, 30], 40, 3], espera: [[10, 20], [30], [40]] },
    { nombre: "Entra delante", argumentos: [[10, 20, 30], 5, 3], espera: [[5, 10], [20], [30]] },
    { nombre: "Nodo más grande", argumentos: [[1, 2, 3, 4], 5, 4], espera: [[1, 2], [3], [4, 5]] },
    { nombre: "Vacía", argumentos: [[], 7, 3], espera: [[7]] },
  ],
  solucion: `function mete(c, x, k) { const r = [...c, x].sort((a, b) => a - b); if (r.length <= k) return [r]; const m = r.length >> 1; return [r.slice(0, m), [r[m]], r.slice(m + 1)]; }`,
} satisfies Ejercicio;
