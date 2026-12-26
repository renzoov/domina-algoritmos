import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'trio_mas_cercano', plantilla: 'def trio_mas_cercano(numeros, meta):\n    # De todas las sumas de tres números, ¿cuál se acerca más a la meta? Devuelve la suma. Hay al menos tres números, y nunca hay empate\n    return None\n' },
    javascript: { funcion: 'trioMasCercano', plantilla: 'function trioMasCercano(numeros, meta) {\n  // De todas las sumas de tres números, ¿cuál se acerca más a la meta? Devuelve la suma. Hay al menos tres números, y nunca hay empate\n  return null;\n}\n' },
    typescript: { funcion: 'trioMasCercano', plantilla: 'function trioMasCercano(numeros: number[], meta: number): number {\n  // De todas las sumas de tres números, ¿cuál se acerca más a la meta? Devuelve la suma. Hay al menos tres números, y nunca hay empate\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Cerca", argumentos: [[4, -1, 2, -4], 3], espera: 2 },
    { nombre: "Justo", argumentos: [[1, 2, 3, 4], 9], espera: 9 },
    { nombre: "Solo tres", argumentos: [[5, 5, 5], 100], espera: 15 },
    { nombre: "Negativos", argumentos: [[-10, -5, -2, 0], -1], espera: -7 },
    { nombre: "Por arriba", argumentos: [[0, 0, 0, 8], 5], espera: 8 },
  ],
  solucion: `function trioMasCercano(n, m) { const x = [...n].sort((a, b) => a - b); let r = Infinity; for (let f = 0; f < x.length - 2; f++) { let i = f + 1, j = x.length - 1; while (i < j) { const s = x[f] + x[i] + x[j]; if (Math.abs(s - m) < Math.abs(r - m)) r = s; if (s < m) i++; else j--; } } return r; }`,
} satisfies Ejercicio;
