import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'giros', plantilla: 'def giros(camino):\n    # Un camino de punto en punto, con y hacia arriba. ¿Cuántas veces se gira a la izquierda y cuántas a la derecha? Seguir recto no cuenta\n    return None\n' },
    javascript: { funcion: 'giros', plantilla: 'function giros(camino) {\n  // Un camino de punto en punto, con y hacia arriba. ¿Cuántas veces se gira a la izquierda y cuántas a la derecha? Seguir recto no cuenta\n  return null;\n}\n' },
    typescript: { funcion: 'giros', plantilla: 'function giros(camino: [number, number][]): [number, number] {\n  // Un camino de punto en punto, con y hacia arriba. ¿Cuántas veces se gira a la izquierda y cuántas a la derecha? Seguir recto no cuenta\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Zigzag", argumentos: [[[0, 0], [2, 0], [2, 2], [4, 2]]], espera: [1, 1] },
    { nombre: "Cuadrado", argumentos: [[[0, 0], [3, 0], [3, 3], [0, 3], [0, 0]]], espera: [3, 0] },
    { nombre: "Recto", argumentos: [[[0, 0], [1, 2], [3, 6]]], espera: [0, 0] },
    { nombre: "Dos puntos", argumentos: [[[0, 0], [5, 5]]], espera: [0, 0] },
  ],
  solucion: `function giros(p) { let i = 0, d = 0; for (let k = 2; k < p.length; k++) { const [a, b, c] = [p[k - 2], p[k - 1], p[k]], z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (z > 0) i++; else if (z < 0) d++; } return [i, d]; }`,
} satisfies Ejercicio;
