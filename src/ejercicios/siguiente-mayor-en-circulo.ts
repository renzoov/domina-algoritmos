import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'siguiente_en_circulo', plantilla: 'def siguiente_en_circulo(numeros):\n    # La lista es un círculo: después del último viene el primero. ¿Cuál es el siguiente mayor de cada uno? Si no hay, -1\n    return None\n' },
    javascript: { funcion: 'siguienteEnCirculo', plantilla: 'function siguienteEnCirculo(numeros) {\n  // La lista es un círculo: después del último viene el primero. ¿Cuál es el siguiente mayor de cada uno? Si no hay, -1\n  return null;\n}\n' },
    typescript: { funcion: 'siguienteEnCirculo', plantilla: 'function siguienteEnCirculo(numeros: number[]): number[] {\n  // La lista es un círculo: después del último viene el primero. ¿Cuál es el siguiente mayor de cada uno? Si no hay, -1\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Da la vuelta", argumentos: [[1, 2, 1]], espera: [2, -1, 2] },
    { nombre: "El último busca al principio", argumentos: [[5, 4, 3, 6, 2]], espera: [6, 6, 6, -1, 5] },
    { nombre: "Iguales", argumentos: [[3, 3]], espera: [-1, -1] },
    { nombre: "Uno", argumentos: [[1]], espera: [-1] },
    { nombre: "Vacía", argumentos: [[]], espera: [] },
  ],
  solucion: `function siguienteEnCirculo(x) { const n = x.length; return x.map((v, i) => { for (let d = 1; d < n; d++) if (x[(i + d) % n] > v) return x[(i + d) % n]; return -1; }); }`,
} satisfies Ejercicio;
