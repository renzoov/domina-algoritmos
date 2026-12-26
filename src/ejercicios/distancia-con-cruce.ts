import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'distancia', plantilla: 'def distancia(a, b):\n    # Cambiar, poner o quitar una letra cuesta 1. Intercambiar dos letras vecinas, también 1.\n    return 0\n' },
    javascript: { funcion: 'distancia', plantilla: 'function distancia(a, b) {\n  // Cambiar, poner o quitar una letra cuesta 1. Intercambiar dos letras vecinas, también 1.\n  return 0;\n}\n' },
    typescript: { funcion: 'distancia', plantilla: 'function distancia(a: string, b: string): number {\n  // Cambiar, poner o quitar una letra cuesta 1. Intercambiar dos letras vecinas, también 1.\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "dos letras cruzadas", argumentos: ["algoritmso","algoritmos"], espera: 1 },
    { nombre: "una letra de menos", argumentos: ["gto","gato"], espera: 1 },
    { nombre: "iguales", argumentos: ["pan","pan"], espera: 0 },
    { nombre: "cruce y cambio", argumentos: ["rpero","perra"], espera: 3 },
    { nombre: "contra nada", argumentos: ["","sol"], espera: 3 },
    { nombre: "cruce al principio", argumentos: ["apn","pan"], espera: 1 },
  ],
  solucion: `function distancia(a, b) { const t = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i ? (j ? 0 : i) : j))); for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { t[i][j] = Math.min(t[i - 1][j] + 1, t[i][j - 1] + 1, t[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) t[i][j] = Math.min(t[i][j], t[i - 2][j - 2] + 1); } return t[a.length][b.length]; }`,
} satisfies Ejercicio;
