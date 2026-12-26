import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'copias', plantilla: 'def copias(n):\n    # Un arreglo dinámico empieza con 4 casillas y se duplica al llenarse. Al agregar n datos de uno en uno, ¿cuántos se copian en total?\n    return 0\n' },
    javascript: { funcion: 'copias', plantilla: 'function copias(n) {\n  // Un arreglo dinámico empieza con 4 casillas y se duplica al llenarse. Al agregar n datos de uno en uno, ¿cuántos se copian en total?\n  return 0;\n}\n' },
    typescript: { funcion: 'copias', plantilla: 'function copias(n: number): number {\n  // Un arreglo dinámico empieza con 4 casillas y se duplica al llenarse. Al agregar n datos de uno en uno, ¿cuántos se copian en total?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "caben sin crecer", argumentos: [4], espera: 0 },
    { nombre: "el quinto obliga a copiar 4", argumentos: [5], espera: 4 },
    { nombre: "el noveno copia otros 8", argumentos: [9], espera: 12 },
    { nombre: "muchos", argumentos: [1000], espera: 1020 },
    { nombre: "ninguno", argumentos: [0], espera: 0 },
  ],
  solucion: `function copias(n) { let c = 0; for (let cap = 4; cap < n; cap *= 2) c += cap; return c; }`,
} satisfies Ejercicio;
