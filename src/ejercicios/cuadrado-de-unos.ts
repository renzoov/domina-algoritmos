import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'lado', plantilla: 'def lado(mapa):\n    # ¿Cuánto mide el lado del cuadrado más grande hecho solo de "1"?\n    return -1\n' },
    javascript: { funcion: 'lado', plantilla: 'function lado(mapa) {\n  // ¿Cuánto mide el lado del cuadrado más grande hecho solo de "1"?\n  return -1;\n}\n' },
    typescript: { funcion: 'lado', plantilla: 'function lado(mapa: string[]): number {\n  // ¿Cuánto mide el lado del cuadrado más grande hecho solo de "1"?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "De dos", argumentos: [["10100", "10111", "11111", "10010"]], espera: 2 },
    { nombre: "De tres", argumentos: [["0111", "1111", "0111"]], espera: 3 },
    { nombre: "Uno solo", argumentos: [["01", "10"]], espera: 1 },
    { nombre: "Ninguno", argumentos: [["0"]], espera: 0 },
  ],
  solucion: `function lado(m) { let d = Array(m[0].length + 1).fill(0), b = 0; for (const f of m) { const e = [0]; for (let c = 1; c <= f.length; c++) { e[c] = f[c - 1] === '1' ? 1 + Math.min(d[c], d[c - 1], e[c - 1]) : 0; b = Math.max(b, e[c]); } d = e; } return b; }`,
} satisfies Ejercicio;
