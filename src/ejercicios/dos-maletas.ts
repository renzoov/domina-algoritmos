import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'diferencia', plantilla: 'def diferencia(pesos):\n    # Reparte todos los objetos en dos maletas, lo más igualadas posible. ¿Cuál es la menor diferencia de peso?\n    return 0\n' },
    javascript: { funcion: 'diferencia', plantilla: 'function diferencia(pesos) {\n  // Reparte todos los objetos en dos maletas, lo más igualadas posible. ¿Cuál es la menor diferencia de peso?\n  return 0;\n}\n' },
    typescript: { funcion: 'diferencia', plantilla: 'function diferencia(pesos: number[]): number {\n  // Reparte todos los objetos en dos maletas, lo más igualadas posible. ¿Cuál es la menor diferencia de peso?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Justo la mitad", argumentos: [[3, 1, 4, 2, 2]], espera: 0 },
    { nombre: "No se puede igualar", argumentos: [[5, 8, 13, 27, 14]], espera: 3 },
    { nombre: "Uno pesa mucho", argumentos: [[1, 1, 10]], espera: 8 },
    { nombre: "Un solo objeto", argumentos: [[7]], espera: 7 },
    { nombre: "Nada", argumentos: [[]], espera: 0 },
  ],
  solucion: `function diferencia(p) { let m = Infinity; for (let n = 0; n < 2 ** p.length; n++) { let d = 0, r = n; for (const x of p) { d += r % 2 ? x : -x; r = Math.floor(r / 2); } m = Math.min(m, Math.abs(d)); } return m; }`,
} satisfies Ejercicio;
