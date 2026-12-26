import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'pocos_cuadrados', plantilla: 'def pocos_cuadrados(n):\n    # Los cuadrados son 1, 4, 9, 16… ¿Cuántos hacen falta, como mínimo, para sumar n? Se pueden repetir\n    return -1\n' },
    javascript: { funcion: 'pocosCuadrados', plantilla: 'function pocosCuadrados(n) {\n  // Los cuadrados son 1, 4, 9, 16… ¿Cuántos hacen falta, como mínimo, para sumar n? Se pueden repetir\n  return -1;\n}\n' },
    typescript: { funcion: 'pocosCuadrados', plantilla: 'function pocosCuadrados(n: number): number {\n  // Los cuadrados son 1, 4, 9, 16… ¿Cuántos hacen falta, como mínimo, para sumar n? Se pueden repetir\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Doce", argumentos: [12], espera: 3 },
    { nombre: "Ya es uno", argumentos: [49], espera: 1 },
    { nombre: "Cuatro", argumentos: [7], espera: 4 },
    { nombre: "Cero", argumentos: [0], espera: 0 },
  ],
  solucion: `function pocosCuadrados(n) { const d = [0]; for (let i = 1; i <= n; i++) { d[i] = i; for (let r = 1; r * r <= i; r++) d[i] = Math.min(d[i], d[i - r * r] + 1); } return d[n]; }`,
} satisfies Ejercicio;
