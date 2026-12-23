import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cambios', plantilla: 'def cambios(mapa):\n    # En cada casilla hay una flecha: «>», «<», «^» o «v». Seguirla es gratis; girarla hacia otro lado cuesta 1. ¿Cuánto cuesta, como mínimo, ir de la esquina de arriba a la izquierda a la de abajo a la derecha?\n    return 0\n' },
    javascript: { funcion: 'cambios', plantilla: 'function cambios(mapa) {\n  // En cada casilla hay una flecha: «>», «<», «^» o «v». Seguirla es gratis; girarla hacia otro lado cuesta 1. ¿Cuánto cuesta, como mínimo, ir de la esquina de arriba a la izquierda a la de abajo a la derecha?\n  return 0;\n}\n' },
    typescript: { funcion: 'cambios', plantilla: 'function cambios(mapa: string[]): number {\n  // En cada casilla hay una flecha: «>», «<», «^» o «v». Seguirla es gratis; girarla hacia otro lado cuesta 1. ¿Cuánto cuesta, como mínimo, ir de la esquina de arriba a la izquierda a la de abajo a la derecha?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Ya lleva", argumentos: [[">>v", "v<<", ">>>"]], espera: 0 },
    { nombre: "Hay que girar", argumentos: [[">>>>", "<<<<", ">>>>", "<<<<"]], espera: 3 },
    { nombre: "Una fila al revés", argumentos: [["<<<"]], espera: 2 },
    { nombre: "Una casilla", argumentos: [["^"]], espera: 0 },
  ],
  solucion: `function cambios(m) { const H = m.length, W = m[0].length, d = m.map(() => Array(W).fill(Infinity)), q = [[0, 0]], D = { '>': [0, 1], '<': [0, -1], '^': [-1, 0], v: [1, 0] }; d[0][0] = 0; while (q.length) { const [f, c] = q.shift(); for (const [k, [a, b]] of Object.entries(D)) { const x = f + a, y = c + b, w = m[f][c] === k ? 0 : 1; if (x < 0 || y < 0 || x >= H || y >= W || d[f][c] + w >= d[x][y]) continue; d[x][y] = d[f][c] + w; if (w) q.push([x, y]); else q.unshift([x, y]); } } return d[H - 1][W - 1]; }`,
} satisfies Ejercicio;
