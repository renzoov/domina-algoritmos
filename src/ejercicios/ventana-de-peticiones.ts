import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'pasan', plantilla: 'def pasan(momentos, limite, ventana):\n    # Las peticiones llegan en orden. Una pasa si en los últimos «ventana» segundos (sin contar justo hace «ventana») han pasado menos de «limite». Las rechazadas no cuentan. Devuelve los momentos de las que pasan\n    return None\n' },
    javascript: { funcion: 'pasan', plantilla: 'function pasan(momentos, limite, ventana) {\n  // Las peticiones llegan en orden. Una pasa si en los últimos «ventana» segundos (sin contar justo hace «ventana») han pasado menos de «limite». Las rechazadas no cuentan. Devuelve los momentos de las que pasan\n  return null;\n}\n' },
    typescript: { funcion: 'pasan', plantilla: 'function pasan(momentos: number[], limite: number, ventana: number): number[] {\n  // Las peticiones llegan en orden. Una pasa si en los últimos «ventana» segundos (sin contar justo hace «ventana») han pasado menos de «limite». Las rechazadas no cuentan. Devuelve los momentos de las que pasan\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres cada diez", argumentos: [[1, 2, 3, 4, 11, 12], 3, 10], espera: [1, 2, 3, 11, 12] },
    { nombre: "A la vez", argumentos: [[5, 5, 5], 2, 1], espera: [5, 5] },
    { nombre: "Muy separadas", argumentos: [[0, 10, 20], 1, 10], espera: [0, 10, 20] },
    { nombre: "El límite del borde", argumentos: [[0, 9, 10], 1, 10], espera: [0, 10] },
    { nombre: "Ninguna", argumentos: [[], 5, 5], espera: [] },
  ],
  solucion: `function pasan(ms, l, v) { const r = []; for (const m of ms) if (r.filter((x) => x > m - v).length < l) r.push(m); return r; }`,
} satisfies Ejercicio;
