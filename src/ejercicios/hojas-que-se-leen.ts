import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hojas_leidas', plantilla: 'def hojas_leidas(hojas, a, b):\n    # Las hojas de un árbol B+, enlazadas y en orden. Se empieza por la última hoja cuyo primer valor sea menor o igual que a (o la primera) y se avanza hasta ver un valor mayor que b o acabar. ¿Cuántas hojas se leen?\n    return 0\n' },
    javascript: { funcion: 'hojasLeidas', plantilla: 'function hojasLeidas(hojas, a, b) {\n  // Las hojas de un árbol B+, enlazadas y en orden. Se empieza por la última hoja cuyo primer valor sea menor o igual que a (o la primera) y se avanza hasta ver un valor mayor que b o acabar. ¿Cuántas hojas se leen?\n  return 0;\n}\n' },
    typescript: { funcion: 'hojasLeidas', plantilla: 'function hojasLeidas(hojas: number[][], a: number, b: number): number {\n  // Las hojas de un árbol B+, enlazadas y en orden. Se empieza por la última hoja cuyo primer valor sea menor o igual que a (o la primera) y se avanza hasta ver un valor mayor que b o acabar. ¿Cuántas hojas se leen?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres hojas", argumentos: [[[10, 15], [20, 25], [30, 35], [40, 45]], 25, 40], espera: 3 },
    { nombre: "Una basta", argumentos: [[[10, 15], [20, 25]], 10, 12], espera: 1 },
    { nombre: "Hasta el final", argumentos: [[[10, 15], [20, 25], [30, 35]], 5, 99], espera: 3 },
    { nombre: "Hay que asomarse", argumentos: [[[10, 15], [20, 25]], 10, 15], espera: 2 },
    { nombre: "Solo la última", argumentos: [[[1, 2], [3, 4]], 4, 9], espera: 1 },
  ],
  solucion: `function hojasLeidas(hs, a, b) { let i = 0; while (i + 1 < hs.length && hs[i + 1][0] <= a) i++; let c = 0; for (; i < hs.length; i++) { c++; if (hs[i].some((x) => x > b)) break; } return c; }`,
} satisfies Ejercicio;
