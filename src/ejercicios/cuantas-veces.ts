import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuantas', plantilla: 'def cuantas(lista, buscado):\n    # La lista está ordenada. Devuelve cuántas veces está el número, sin recorrerla entera\n    return 0\n' },
    javascript: { funcion: 'cuantas', plantilla: 'function cuantas(lista, buscado) {\n  // La lista está ordenada. Devuelve cuántas veces está el número, sin recorrerla entera\n  return 0;\n}\n' },
    typescript: { funcion: 'cuantas', plantilla: 'function cuantas(lista: number[], buscado: number): number {\n  // La lista está ordenada. Devuelve cuántas veces está el número, sin recorrerla entera\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro veces", argumentos: [[1, 3, 3, 3, 3, 5], 3], espera: 4 },
    { nombre: "Una vez", argumentos: [[1, 3, 5], 5], espera: 1 },
    { nombre: "No está", argumentos: [[1, 3, 5], 4], espera: 0 },
    { nombre: "Todos iguales", argumentos: [[7, 7, 7], 7], espera: 3 },
    { nombre: "Lista vacía", argumentos: [[], 7], espera: 0 },
  ],
  solucion: `function cuantas(l, x) { const f = (v) => { let i = 0, d = l.length - 1; while (i <= d) { const m = (i + d) >> 1; if (l[m] < v) i = m + 1; else d = m - 1; } return i; }; return f(x + 1) - f(x); }`,
} satisfies Ejercicio;
