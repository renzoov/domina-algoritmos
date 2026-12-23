import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'raiz_entera', plantilla: 'def raiz_entera(n):\n    # Devuelve el mayor entero cuyo cuadrado no pasa de n, buscando la respuesta por mitades\n    return 0\n' },
    javascript: { funcion: 'raizEntera', plantilla: 'function raizEntera(n) {\n  // Devuelve el mayor entero cuyo cuadrado no pasa de n, buscando la respuesta por mitades\n  return 0;\n}\n' },
    typescript: { funcion: 'raizEntera', plantilla: 'function raizEntera(n: number): number {\n  // Devuelve el mayor entero cuyo cuadrado no pasa de n, buscando la respuesta por mitades\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Exacta", argumentos: [49], espera: 7 },
    { nombre: "Entre dos", argumentos: [50], espera: 7 },
    { nombre: "Cero", argumentos: [0], espera: 0 },
    { nombre: "Uno", argumentos: [1], espera: 1 },
    { nombre: "Grande", argumentos: [1000000000000], espera: 1000000 },
  ],
  solucion: `function raizEntera(n) { let i = 0, d = n; while (i <= d) { const m = Math.floor((i + d) / 2); if (m * m <= n) i = m + 1; else d = m - 1; } return d; }`,
} satisfies Ejercicio;
