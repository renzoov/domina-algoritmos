import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'contentos', plantilla: 'def contentos(hambre, galletas):\n    # Cada niño queda contento con una galleta de su tamaño o mayor. Una por niño, como mucho. ¿Cuántos pueden quedar contentos?\n    return 0\n' },
    javascript: { funcion: 'contentos', plantilla: 'function contentos(hambre, galletas) {\n  // Cada niño queda contento con una galleta de su tamaño o mayor. Una por niño, como mucho. ¿Cuántos pueden quedar contentos?\n  return 0;\n}\n' },
    typescript: { funcion: 'contentos', plantilla: 'function contentos(hambre: number[], galletas: number[]): number {\n  // Cada niño queda contento con una galleta de su tamaño o mayor. Una por niño, como mucho. ¿Cuántos pueden quedar contentos?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Sobra hambre", argumentos: [[1, 2, 3], [1, 1]], espera: 1 },
    { nombre: "Sobran galletas", argumentos: [[1, 2], [1, 2, 3]], espera: 2 },
    { nombre: "Desordenados", argumentos: [[7, 5, 9], [6, 8, 5]], espera: 2 },
    { nombre: "Sin galletas", argumentos: [[1], []], espera: 0 },
  ],
  solucion: `function contentos(h, g) { h = [...h].sort((a, b) => a - b); let c = 0; for (const x of [...g].sort((a, b) => a - b)) if (c < h.length && x >= h[c]) c++; return c; }`,
} satisfies Ejercicio;
