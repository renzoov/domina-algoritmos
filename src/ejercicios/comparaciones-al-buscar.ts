import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comparaciones', plantilla: 'def comparaciones(texto, patron):\n    # ¿Cuántas parejas de letras compara la búsqueda directa si prueba TODOS los comienzos posibles?\n    return -1\n' },
    javascript: { funcion: 'comparaciones', plantilla: 'function comparaciones(texto, patron) {\n  // ¿Cuántas parejas de letras compara la búsqueda directa si prueba TODOS los comienzos posibles?\n  return -1;\n}\n' },
    typescript: { funcion: 'comparaciones', plantilla: 'function comparaciones(texto: string, patron: string): number {\n  // ¿Cuántas parejas de letras compara la búsqueda directa si prueba TODOS los comienzos posibles?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "El peor caso", argumentos: ["aaaaa", "aab"], espera: 9 },
    { nombre: "Falla siempre a la primera", argumentos: ["abcdef", "xy"], espera: 5 },
    { nombre: "Con aciertos", argumentos: ["banana", "ana"], espera: 8 },
    { nombre: "No cabe", argumentos: ["sol", "solar"], espera: 0 },
  ],
  solucion: `function comparaciones(t, p) { let r = 0; for (let i = 0; i + p.length <= t.length; i++) for (let j = 0; j < p.length; j++) { r++; if (t[i + j] !== p[j]) break; } return r; }`,
} satisfies Ejercicio;
