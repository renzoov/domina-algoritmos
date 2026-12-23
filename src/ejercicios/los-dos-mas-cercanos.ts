import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'distancia', plantilla: 'def distancia(puntos):\n    # Puntos [x, y], sin ordenar. ¿Cuál es la menor distancia entre dos, elevada al cuadrado?\n    return 0\n' },
    javascript: { funcion: 'distancia', plantilla: 'function distancia(puntos) {\n  // Puntos [x, y], sin ordenar. ¿Cuál es la menor distancia entre dos, elevada al cuadrado?\n  return 0;\n}\n' },
    typescript: { funcion: 'distancia', plantilla: 'function distancia(puntos: number[][]): number {\n  // Puntos [x, y], sin ordenar. ¿Cuál es la menor distancia entre dos, elevada al cuadrado?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Los del dibujo, revueltos", argumentos: [[[25, 11], [2, 3], [38, 6], [8, 7], [22, 10], [13, 12], [33, 14], [5, 14], [29, 3], [18, 4]]], espera: 10 },
    { nombre: "Uno a cada lado", argumentos: [[[0, 0], [9, 0], [10, 1], [20, 0]]], espera: 2 },
    { nombre: "Dos iguales", argumentos: [[[3, 3], [1, 1], [3, 3]]], espera: 0 },
    { nombre: "En vertical", argumentos: [[[5, 0], [5, 10], [5, 4]]], espera: 16 },
  ],
  solucion: `function distancia(p) { let m = Infinity; for (let i = 0; i < p.length; i++) for (let j = 0; j < i; j++) m = Math.min(m, (p[i][0] - p[j][0]) ** 2 + (p[i][1] - p[j][1]) ** 2); return m; }`,
} satisfies Ejercicio;
