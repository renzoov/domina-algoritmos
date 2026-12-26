import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_rotacion', plantilla: 'def es_rotacion(a, b):\n    # ¿Se obtiene b pasando letras del principio de a al final? «rosal» → «salro»\n    return None\n' },
    javascript: { funcion: 'esRotacion', plantilla: 'function esRotacion(a, b) {\n  // ¿Se obtiene b pasando letras del principio de a al final? «rosal» → «salro»\n  return null;\n}\n' },
    typescript: { funcion: 'esRotacion', plantilla: 'function esRotacion(a: string, b: string): boolean {\n  // ¿Se obtiene b pasando letras del principio de a al final? «rosal» → «salro»\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos letras al final", argumentos: ["rosal", "salro"], espera: true },
    { nombre: "Mismas letras, otro orden", argumentos: ["rosal", "solar"], espera: false },
    { nombre: "Sin mover nada", argumentos: ["luz", "luz"], espera: true },
    { nombre: "Distinto largo", argumentos: ["ana", "an"], espera: false },
    { nombre: "Con repetidas", argumentos: ["aab", "aba"], espera: true },
  ],
  solucion: `function esRotacion(a, b) { return a.length === b.length && (a + a).includes(b); }`,
} satisfies Ejercicio;
