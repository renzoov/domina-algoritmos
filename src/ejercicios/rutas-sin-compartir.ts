import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'rutas', plantilla: 'def rutas(vecinos):\n    # Calles de un solo sentido. ¿Cuántos camiones pueden ir a la vez del cruce 0 al último, sin que dos usen la misma calle?\n    return 0\n' },
    javascript: { funcion: 'rutas', plantilla: 'function rutas(vecinos) {\n  // Calles de un solo sentido. ¿Cuántos camiones pueden ir a la vez del cruce 0 al último, sin que dos usen la misma calle?\n  return 0;\n}\n' },
    typescript: { funcion: 'rutas', plantilla: 'function rutas(vecinos: number[][]): number {\n  // Calles de un solo sentido. ¿Cuántos camiones pueden ir a la vez del cruce 0 al último, sin que dos usen la misma calle?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos rutas", argumentos: [[[1, 2], [3], [3], []]], espera: 2 },
    { nombre: "Hay que cambiar una", argumentos: [[[1, 2], [2, 3], [3], []]], espera: 2 },
    { nombre: "Un cuello de botella", argumentos: [[[1, 2], [3], [3], [4], []]], espera: 1 },
    { nombre: "No se llega", argumentos: [[[1], [], []]], espera: 0 },
  ],
  solucion: `function rutas(ve) { const n = ve.length, r = Array.from({ length: n }, () => Array(n).fill(0)); ve.forEach((v, a) => v.forEach((b) => r[a][b]++)); for (let t = 0; ; t++) { const d = Array(n).fill(-1); d[0] = 0; const c = [0]; for (const x of c) for (let v = 0; v < n; v++) if (r[x][v] > 0 && d[v] < 0) { d[v] = x; c.push(v); } if (d[n - 1] < 0) return t; for (let v = n - 1; v !== 0; v = d[v]) { r[d[v]][v]--; r[v][d[v]]++; } } }`,
} satisfies Ejercicio;
