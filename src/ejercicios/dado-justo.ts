import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tiradas', plantilla: 'def tiradas(azar, caras):\n    # Tienes números al azar del 0 al 7 y quieres un dado justo de «caras» caras, 8 como mucho. Usa cada número una sola vez: si es menor que caras, la tirada es ese número más 1; si no, se tira y se pasa al siguiente. ¿Qué tiradas salen?\n    return None\n' },
    javascript: { funcion: 'tiradas', plantilla: 'function tiradas(azar, caras) {\n  // Tienes números al azar del 0 al 7 y quieres un dado justo de «caras» caras, 8 como mucho. Usa cada número una sola vez: si es menor que caras, la tirada es ese número más 1; si no, se tira y se pasa al siguiente. ¿Qué tiradas salen?\n  return null;\n}\n' },
    typescript: { funcion: 'tiradas', plantilla: 'function tiradas(azar: number[], caras: number): number[] {\n  // Tienes números al azar del 0 al 7 y quieres un dado justo de «caras» caras, 8 como mucho. Usa cada número una sola vez: si es menor que caras, la tirada es ese número más 1; si no, se tira y se pasa al siguiente. ¿Qué tiradas salen?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Seis caras", argumentos: [[3, 7, 0, 5, 6, 2], 6], espera: [4, 1, 6, 3] },
    { nombre: "Moneda", argumentos: [[1, 4, 0, 1], 2], espera: [2, 1, 2] },
    { nombre: "Ocho caras", argumentos: [[7, 0], 8], espera: [8, 1] },
    { nombre: "Mala suerte", argumentos: [[6, 7, 6], 6], espera: [] },
  ],
  solucion: `function tiradas(a, c) { return a.filter((x) => x < c).map((x) => x + 1); }`,
} satisfies Ejercicio;
