import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'bytes_utf8', plantilla: 'def bytes_utf8(puntos):\n    # Recibe puntos de código y devuelve cuántos bytes ocupan en UTF-8\n    return 0\n' },
    javascript: { funcion: 'bytesUtf8', plantilla: 'function bytesUtf8(puntos) {\n  // Recibe puntos de código y devuelve cuántos bytes ocupan en UTF-8\n  return 0;\n}\n' },
    typescript: { funcion: 'bytesUtf8', plantilla: 'function bytesUtf8(puntos: number[]): number {\n  // Recibe puntos de código y devuelve cuántos bytes ocupan en UTF-8\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "La palabra «año»", argumentos: [[97, 241, 111]], espera: 4 },
    { nombre: "El símbolo del euro", argumentos: [[8364]], espera: 3 },
    { nombre: "Un emoji", argumentos: [[128077]], espera: 4 },
    { nombre: "Los límites", argumentos: [[127, 128, 2047, 2048, 65535, 65536]], espera: 15 },
    { nombre: "Vacío", argumentos: [[]], espera: 0 },
  ],
  solucion: `function bytesUtf8(p) { return p.reduce((s, x) => s + (x < 128 ? 1 : x < 2048 ? 2 : x < 65536 ? 3 : 4), 0); }`,
} satisfies Ejercicio;
