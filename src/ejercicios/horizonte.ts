import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'horizonte', plantilla: 'def horizonte(edificios):\n    # Cada edificio es [desde, hasta, alto]. Devuelve los puntos [x, alto] donde cambia la altura de la silueta, de izquierda a derecha\n    return None\n' },
    javascript: { funcion: 'horizonte', plantilla: 'function horizonte(edificios) {\n  // Cada edificio es [desde, hasta, alto]. Devuelve los puntos [x, alto] donde cambia la altura de la silueta, de izquierda a derecha\n  return null;\n}\n' },
    typescript: { funcion: 'horizonte', plantilla: 'function horizonte(edificios: [number, number, number][]): [number, number][] {\n  // Cada edificio es [desde, hasta, alto]. Devuelve los puntos [x, alto] donde cambia la altura de la silueta, de izquierda a derecha\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos y uno", argumentos: [[[1, 5, 3], [3, 7, 5], [9, 11, 2]]], espera: [[1, 3], [3, 5], [7, 0], [9, 2], [11, 0]] },
    { nombre: "Pegados e iguales", argumentos: [[[0, 2, 3], [2, 5, 3]]], espera: [[0, 3], [5, 0]] },
    { nombre: "Uno detrás de otro", argumentos: [[[1, 10, 4], [3, 5, 2]]], espera: [[1, 4], [10, 0]] },
    { nombre: "Empiezan juntos", argumentos: [[[1, 4, 2], [1, 3, 6]]], espera: [[1, 6], [3, 2], [4, 0]] },
    { nombre: "Ninguno", argumentos: [[]], espera: [] },
  ],
  solucion: `function horizonte(e) { const xs = [...new Set(e.flatMap((b) => [b[0], b[1]]))].sort((a, b) => a - b), r = []; let h = 0; for (const x of xs) { const a = Math.max(0, ...e.filter((b) => b[0] <= x && x < b[1]).map((b) => b[2])); if (a !== h) { r.push([x, a]); h = a; } } return r; }`,
} satisfies Ejercicio;
