import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'se_oyen', plantilla: 'def se_oyen(puntos, alcance):\n    # ¿Cuántas parejas de puntos están a «alcance» o menos de distancia? Es un número entero mayor que 0\n    return -1\n' },
    javascript: { funcion: 'seOyen', plantilla: 'function seOyen(puntos, alcance) {\n  // ¿Cuántas parejas de puntos están a «alcance» o menos de distancia? Es un número entero mayor que 0\n  return -1;\n}\n' },
    typescript: { funcion: 'seOyen', plantilla: 'function seOyen(puntos: [number, number][], alcance: number): number {\n  // ¿Cuántas parejas de puntos están a «alcance» o menos de distancia? Es un número entero mayor que 0\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: [[[0, 0], [3, 4], [10, 10]], 5], espera: 1 },
    { nombre: "Todos juntos", argumentos: [[[0, 0], [1, 0], [0, 1]], 2], espera: 3 },
    { nombre: "Con negativos", argumentos: [[[-1, 0], [1, 0], [-9, 0]], 2], espera: 1 },
    { nombre: "Uno solo", argumentos: [[[5, 5]], 3], espera: 0 },
  ],
  solucion: `function seOyen(p, r) { let n = 0; for (let i = 0; i < p.length; i++) for (let j = 0; j < i; j++) if ((p[i][0] - p[j][0]) ** 2 + (p[i][1] - p[j][1]) ** 2 <= r * r) n++; return n; }`,
} satisfies Ejercicio;
