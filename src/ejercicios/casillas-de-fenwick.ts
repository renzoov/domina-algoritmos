import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'casillas', plantilla: 'def casillas(i):\n    # ¿Qué casillas visita un árbol de Fenwick para sumar los i primeros? En el orden en que las visita\n    return []\n' },
    javascript: { funcion: 'casillas', plantilla: 'function casillas(i) {\n  // ¿Qué casillas visita un árbol de Fenwick para sumar los i primeros? En el orden en que las visita\n  return [];\n}\n' },
    typescript: { funcion: 'casillas', plantilla: 'function casillas(i: number): number[] {\n  // ¿Qué casillas visita un árbol de Fenwick para sumar los i primeros? En el orden en que las visita\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "El 6", argumentos: [6], espera: [6, 4] },
    { nombre: "El 7", argumentos: [7], espera: [7, 6, 4] },
    { nombre: "Una potencia de dos", argumentos: [16], espera: [16] },
    { nombre: "El 13", argumentos: [13], espera: [13, 12, 8] },
    { nombre: "Ninguno", argumentos: [0], espera: [] },
  ],
  solucion: `function casillas(i) { const r = []; for (; i > 0; i -= i & -i) r.push(i); return r; }`,
} satisfies Ejercicio;
